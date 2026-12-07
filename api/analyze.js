const CANDIDATE_GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite"
];

const DEFAULT_PROMPT =
  "Analyze this image thoroughly and return ONLY valid JSON with fields: title, domain {icon, name, context, mood}, part1 {what_is, what_is_body, quick_facts {item, brand_or_origin, materials, colors_simple}, depicts, depicts_body, key_elements [{item, desc}], fun_facts}, and report {title, categories, executive_summary, overview {description, primary_subject, visual_context}, objects [{id, name, category, qty, position, box, conf}], attributes [{entity, material, texture, color, hallmarks}], scene {indoor, lighting, atmosphere, background}, spatial {foreground, midground, background}, ocr [{text, loc, conf}], composition {framing, symmetry, focal, rule_of_thirds}, quality {sharpness, blur, noise, exposure}, contextual {actions, state}, anomalies {reflections, glitches}, summary {interpretation, findings, takeaway}}. For unreadable text emit [GARBLED/UNREADABLE].";

function parseJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

async function queryGeminiModel(model, apiKey, contents, useThinkingZero) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18000);
  try {
    const generationConfig = {
      responseMimeType: "application/json",
      maxOutputTokens: 4096,
      ...(useThinkingZero ? { thinkingConfig: { thinkingBudget: 0 } } : {})
    };
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const apiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents, generationConfig }),
      signal: controller.signal
    });
    clearTimeout(timer);
    return apiRes;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

module.exports = async function handler(req, res) {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();

  if (req.method === "GET") {
    return res.status(200).json({
      configured: Boolean(apiKey),
      models: CANDIDATE_GEMINI_MODELS
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      configured: false,
      error: "GEMINI_API_KEY is not configured in Vercel Environment Variables."
    });
  }

  const body = parseJsonBody(req);
  const rawBase64 = typeof body.base64 === "string" ? body.base64.trim() : "";
  const base64 = rawBase64.includes(",") ? rawBase64.split(",").pop() : rawBase64;
  const mimeType = typeof body.mimeType === "string" && body.mimeType.startsWith("image/")
    ? body.mimeType
    : "image/jpeg";
  const prompt = typeof body.prompt === "string" && body.prompt.trim()
    ? body.prompt
    : DEFAULT_PROMPT;

  if (!base64) {
    return res.status(400).json({ ok: false, error: "Missing base64 image payload." });
  }

  const contents = [{
    parts: [
      { text: prompt },
      { inlineData: { mimeType, data: base64 } }
    ]
  }];

  const attempts = [];

  for (const model of CANDIDATE_GEMINI_MODELS) {
    try {
      let apiRes = await queryGeminiModel(model, apiKey, contents, model.startsWith("gemini-2.5"));

      // If 2.5 rejected thinkingConfig, retry the same model without it
      if (!apiRes.ok && model.startsWith("gemini-2.5") && apiRes.status === 400) {
        const firstErr = await apiRes.text().catch(() => "");
        if (firstErr.toLowerCase().includes("thinking")) {
          apiRes = await queryGeminiModel(model, apiKey, contents, false);
        } else {
          attempts.push(`${model} HTTP 400: ${firstErr.slice(0, 160)}`);
          continue;
        }
      }

      if (!apiRes.ok) {
        const errText = await apiRes.text().catch(() => "");
        attempts.push(`${model} HTTP ${apiRes.status}: ${errText.slice(0, 160)}`);
        continue;
      }

      const data = await apiRes.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = (parts.find((p) => p && typeof p.text === "string" && !p.thought) || parts[0] || {}).text;

      if (!text) {
        const blockReason = data?.promptFeedback?.blockReason || data?.candidates?.[0]?.finishReason || "empty content";
        attempts.push(`${model}: ${blockReason}`);
        continue;
      }

      return res.status(200).json({ ok: true, model, text });
    } catch (err) {
      attempts.push(`${model}: ${err.message || "request failed"}`);
    }
  }

  return res.status(502).json({
    ok: false,
    error: "All candidate Gemini models failed.",
    detail: attempts.join(" | ")
  });
};
