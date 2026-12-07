const CANDIDATE_GEMINI_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash"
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

  const payload = {
    contents: [{
      parts: [
        { text: prompt },
        { inlineData: { mimeType, data: base64 } }
      ]
    }],
    generationConfig: {
      responseMimeType: "application/json"
    }
  };

  let lastError = "No candidate model succeeded.";

  for (const model of CANDIDATE_GEMINI_MODELS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const modelPayload = {
        contents: payload.contents,
        generationConfig: {
          responseMimeType: "application/json",
          ...(model.startsWith("gemini-2.5") ? { thinkingConfig: { thinkingBudget: 0 } } : {})
        }
      };
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const apiRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(modelPayload),
        signal: controller.signal
      });
      clearTimeout(timer);

      if (!apiRes.ok) {
        const errText = await apiRes.text().catch(() => "");
        lastError = `${model} HTTP ${apiRes.status}: ${errText.slice(0, 200)}`;
        continue;
      }

      const data = await apiRes.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = (parts.find((p) => p && typeof p.text === "string" && !p.thought) || parts[0] || {}).text;

      if (!text) {
        lastError = `${model} returned empty content.`;
        continue;
      }

      return res.status(200).json({ ok: true, model, text });
    } catch (err) {
      clearTimeout(timer);
      lastError = `${model}: ${err.message || "request failed"}`;
    }
  }

  return res.status(502).json({
    ok: false,
    error: "All candidate Gemini models failed.",
    detail: lastError
  });
};
