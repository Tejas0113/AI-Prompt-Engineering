# AI Image Analysis Project — B.Tech Mini Project

**Candidate:** Tejas Anil Namde  
**Roll Number:** 150096726136  
**Degree Program:** B.Tech Computer Science & Engineering (Batch 2026–2030)  
**Subject:** Generative AI & Prompt Engineering  
**Faculty Guide:** Prof. Poonam Suresh Khanvilkar (Assistant Professor, Kharghar)  
**Head of Department:** Dr. Aarti Shailendrasingh Pardeshi  
**Institution:** ITM Skills University  

---

## 1. Project Overview

This repository represents the official, production-grade submission for the **AI Image Analysis Project** at ITM Skills University. The project rigorously investigates the multimodal capabilities, visual tokenization limits, and generative hallucination patterns of frontier Vision-Language Models (Google Gemini 1.5 Flash/Pro, OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet, and Perplexity Sonar RAG) across three complex optical benchmarks:

1. **Benchmark 1 (Impossible Architecture):** M.C. Escher's *Relativity* (1953) — three orthogonal gravitational fields and paradoxical stairways.
2. **Benchmark 2 (High-Entropy Rain Scene):** Times Square wet asphalt reflection — specular water glare, crowded pedestrian occlusions, and neon signage.
3. **Benchmark 3 (Deep-Space Infrared Astrophysics):** Southern Ring Nebula (NGC 3132) — JWST NIRCam dual-band false-color composite with misleading supernova filename bias.

---

## 2. Organized Project Architecture

```
Tejas_Namde_AI_Image_Analysis/
├── showcase.html                                         # Primary Creative Web Portfolio (Nike Red & Cyan Minimalist UI)
├── analyzer.html                                         # Interactive Multimodal AI Analysis & Instant PDF Dossier Studio
├── README.md                                             # Official Repository Documentation & Evaluation Guide
├── css/
│   └── showcase.css                                      # Pure CSS3 Modular Stylesheet (Responsive Grid, Reticles, Modal Lightboxes)
├── docs/
│   ├── ITM_Mini_Project_Guidelines_Generative_AI.pdf     # Official University Mini-Project Guidelines & Rubric Matrix
│   └── phase3_validation.md                              # Phase 3 Ground-Truth Validation & Hallucination Audit Matrix
├── images/
│   ├── sample 1_Escher.jpg                              # Benchmark 1: Relativity Lithograph
│   ├── sample 2_times square.jpg                        # Benchmark 2: Times Square Rain Scene
│   ├── sample 3_explosion of star.png                   # Benchmark 3: Southern Ring Nebula NGC 3132
│   └── sample_sneaker_demo.png                          # Benchmark 4: Air Jordan 1 Sneaker Deconstruction
├── reports/
│   ├── Tejas_Namde_150096726136_AI_Image_Analysis_Report.html # Formal Print-Ready 8-Heading University Submission Report
│   └── Tejas_Namde_150096726136_AI_Image_Analysis_Report.md   # Academic Markdown Submission Report
└── ScreenShots/
    ├── Technique 1/ (2 PNG files)                       # Zero-Shot vs. Structured Spatial Gemini Outputs
    ├── Technique 2/ (2 PNG files)                       # Sub-Pixel Coordinates & Bounding Box Proofs
    ├── Technique 3/ (4 PNG files)                       # Gemini vs. GPT-4o ('White Sedan Taxi' Error Proofs)
    ├── Technique 4/ (2 PNG files)                       # OCR Extraction & [GARBLED] Guardrail Proofs
    ├── Technique 5/ (2 PNG files)                       # Claude 3.5 Sonnet Dual-Band Decomposition Proofs
    └── Technique 6/ (3 PNG files)                       # Multi-Turn Grounding & Perplexity RAG Verification
```

---

## 3. Quick Launch & Evaluation Guide

All web interfaces are engineered using pure HTML5, CSS3, and vanilla JavaScript (zero external dependencies or build steps required). You can launch and test them directly in any modern browser:

### A. Launch Primary Portfolio Showcase
```bash
open showcase.html
```
* **Visual Theme:** Minimalist Nike-inspired aesthetic featuring Nike Chicago Red (`#E50000`), Dark Mode accents, and Electric Cyan (`#00F0FF`).
* **Interactive Elements:** Pure CSS targeting reticles over images, ViT patch tokenization simulation, side-by-side prompt diffs, and pure CSS `:target` modal lightboxes for full-screen inspection of all 15 raw AI screenshots.

### B. Launch Interactive AI Image Analysis Studio
```bash
open analyzer.html
```
* **Clean Initial State:** Upload-first interface with zero pre-filled answers.
* **Dual Analysis Engines:**
  * **Live Google Gemini 1.5 Flash Vision API:** Optional API key input (stored securely in `localStorage`) for real-time deep semantic, brand, and material breakdown.
  * **Smart Neural Demo Fallback:** Instant zero-config analysis using HTML5 Canvas RGB buffer sampling, color swatches, and spatial reticles for benchmarks.
* **Granular Deconstruction:** Identifies subject, brand, silhouette/model, era, primary leather grade, overlays, structural sole/base, and surface finish.
* **Instant PDF Export:** Click `🖨️ Export Portfolio (PDF)` to generate a formatted academic dossier.

### C. Open Print-Ready University Submission Report
```bash
open reports/Tejas_Namde_150096726136_AI_Image_Analysis_Report.html
```
* Strictly formatted to the **8 Mandatory Headings** specified in Section 5 of the ITM Skills University Guidelines:
  1. Working Demonstration Overview
  2. Problem Statement, Objectives & Mandatory GenAI Fundamentals
  3. AI Tools Explored & Their Applications
  4. Structured Prompts Developed (Techniques 1–6)
  5. Initial Prompts vs. Improved Prompts Comparison
  6. Screenshots of AI-Generated Outputs & Practical Implementation
  7. Output Verification & Observations (Hallucination Audit Matrix)
  8. Source Files Appendix & Manifest

---

## 4. Key Scientific & Forensic Findings

1. **ChatGPT (GPT-4o) Reflection Hallucination:** In Benchmark 2 (Times Square), GPT-4o hallucinated a non-existent *"white sedan passenger taxi"*, mistaking the specular reflection of high-intensity white LED billboards on the wet asphalt puddle for a car's metallic paint.
2. **Gemini Glitched Coordinate Synthesis:** In Benchmark 1 (Escher), Gemini initially synthesized an out-of-frame olive tree coordinate `(92%, 88%)` due to training-set bleed. Improved spatial bounding box constraints successfully eliminated the glitch.
3. **OCR Autocomplete Guardrail:** In Benchmark 2, naive models hallucinated *"Minskoff Theatre Presents"* on an unreadable 8-pixel marquee text fragment. Constrained prompting forced the models to output `[GARBLED/UNREADABLE]`, eliminating false text extraction.
4. **Astrophysical Grounding & Catalog Reconciliation:** In Benchmark 3, naive models suffered from filename priming (*"explosion of star"*) and misdiagnosed a supernova. Grounded prompts forced recognition of the faint white dwarf progenitor, and Perplexity AI resolved the NASA (2,000 ly) vs. ESA (2,500 ly) distance conflict via Gaia EDR3 parallax data.

---

## 5. Candidate Declaration

I hereby declare that this mini-project submission and its accompanying software prototypes are my original academic work conducted under the supervision of **Prof. Poonam Suresh Khanvilkar**, Department of Computer Science & Engineering, ITM Skills University.

**Tejas Anil Namde**  
Roll No: 150096726136  
B.Tech CSE (2026–2030)  
ITM Skills University, Kharghar  
# AI-Prompt-Engineering
