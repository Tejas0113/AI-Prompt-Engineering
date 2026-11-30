# ITM SKILLS UNIVERSITY
## Department of Computer Science & Engineering
### B.Tech Individual Mini Project Final Report

---

# AI Image Analysis Project
**Empirical Multi-Modal Vision Benchmarking, Prompt Constraint Engineering, and Generative Hallucination Auditing**

| Metadata Field | Academic Details |
| :--- | :--- |
| **Student Name** | **Tejas Anil Namde** |
| **Roll Number** | **150096726136** |
| **Academic Program** | B.Tech Computer Science & Engineering (Batch 2026–2030) |
| **Course Title** | Generative AI & Prompt Engineering |
| **Faculty Guide** | Prof. Poonam Suresh Khanvilkar (Assistant Professor, Kharghar) |
| **Head of Department** | Dr. Aarti Shailendrasingh Pardeshi (HOD, Computer Science) |
| **Project Deliverables**| Visual Showcase Website, Academic Dossier, Phase 3 Matrix, Formal Report |
| **Submission Date** | November 23, 2026 |

---

## Table of Contents
1. [Working Demonstration Overview](#1-working-demonstration-overview)
2. [Problem Statement, Objectives & Mandatory GenAI Fundamentals](#2-problem-statement-objectives--mandatory-genai-fundamentals)
3. [AI Tools Explored & Their Applications](#3-ai-tools-explored--their-applications)
4. [Structured Prompts Developed (Techniques 1–6)](#4-structured-prompts-developed-techniques-16)
5. [Initial Prompts vs. Improved Prompts Comparison](#5-initial-prompts-vs-improved-prompts-comparison)
6. [Screenshots of AI-Generated Outputs & Practical Implementation](#6-screenshots-of-ai-generated-outputs--practical-implementation)
7. [Output Verification & Observations](#7-output-verification--observations)
8. [Source Files Appendix & Local Execution Guide](#8-source-files-appendix--local-execution-guide)

---

## 1. Working Demonstration Overview

### 1.1 Project Scope & University Mandate
This project was undertaken strictly in alignment with the individual project allocation guidelines issued by **Prof. Poonam Suresh Khanvilkar** for the course *Generative AI & Prompt Engineering* at ITM Skills University. For Roll Number **150096726136**, the assigned project topic is:
> **"AI Image Analysis Project: Upload sample images to multimodal AI tools and generate detailed observations, evaluate prompt engineering techniques, isolate AI hallucinations, and document practical findings."**

### 1.2 Dual-Suite Interactive Web Architecture
In fulfillment of Section 3 of the University Guidelines ("Website / Project Presentation through HTML5 and CSS3 without requiring advanced JavaScript dependencies"), two complementary, production-grade web systems were developed:
1. **Primary Visual Studio Showcase (`showcase.html` / `css/showcase.css`)**: A vibrant, high-impact Red & White editorial showcase inspired by minimalist modern product design (Nike UI aesthetic). Features interactive HUD targeting reticles over the test images, Vision Transformer patch tokenization simulation, side-by-side prompt diffs, and pure CSS `:target` modal lightboxes for instant single-click full-screen inspection of all raw AI screenshot proofs.
2. **Interactive AI Image Analysis & PDF Dossier Tool (`analyzer.html`)**: A live client-side multimodal analysis workstation allowing users to drag-and-drop any custom image (or choose benchmark presets), query Google Gemini 1.5 Flash Vision for deep object, brand, and material deconstruction, sample HTML5 Canvas pixel buffers, render dynamic spatial reticles, and compile an official downloadable portfolio in PDF format.

---

## 2. Problem Statement, Objectives & Mandatory GenAI Fundamentals

### 2.1 Problem Statement
While multimodal Vision-Language Models (VLMs) demonstrate remarkable generative capabilities, they remain susceptible to **multimodal visual hallucinations**. In the presence of complex orthogonal perspective lines, high specular glare, occluded micro-text, or biased prompt prefixes, VLMs confabulate non-existent objects, misidentify colors, and misinterpret physical phenomena. Without structured prompt engineering guardrails, zero-shot multimodal outputs cannot be trusted for scientific, medical, or security applications.

### 2.2 Project Objectives
1. **Empirical Benchmarking**: Stress-test 4 frontier multimodal AI models across 3 diverse optical domains: impossible geometry, high-entropy rain scenes, and deep-space infrared imagery.
2. **Technique Optimization**: Implement and contrast 6 prompt engineering paradigms (Zero-Shot, Coordinate Localization, JSON Constraints, Negative OCR Guardrails, Chain-of-Thought Decomposition, and Multi-Turn Grounding).
3. **Forensic Auditing**: Systematically catch, isolate, and prove at least 4 concrete multimodal errors/hallucinations.
4. **Clean Web Standards**: Package all findings into a pure HTML5/CSS3 web showcase requiring zero external JavaScript libraries.

### 2.3 Mandatory GenAI Fundamentals
- **AI &rarr; ML &rarr; DL &rarr; GenAI**: AI encompasses all intelligent computation; ML discovers mathematical patterns from data; DL utilizes deep multi-layered neural networks; GenAI generates novel content conditioned on multimodal input prompts.
- **Vision Transformers (ViT) & Patch Slicing**: Multimodal LLMs convert images into $16 \times 16$ non-overlapping pixel patches, project them linearly into embedding vectors, add 2D spatial positional encodings, and process them in joint cross-attention layers alongside text tokens.
- **Context Windows & Visual Budget**: High-resolution images consume substantial token quotas (typically 256 to 1,600 visual tokens). Without explicit coordinate prompting, models suffer from *attention dissipation*, missing subtle camouflaged objects.
- **Prompting Paradigms**: Zero-Shot, Few-Shot, Role-Based, Constraint-Based, Negative Guardrails, and Chain-of-Thought (CoT).
- **Responsible AI**: Hallucination suppression, citation attribution, and transparency in synthetic outputs.

---

## 3. AI Tools Explored & Their Applications

| AI Platform | Architecture & Vendor | Core Role in Project | Empirical Performance |
| :--- | :--- | :--- | :--- |
| **Google Gemini 1.5 Pro** | Native Multimodal Transformer (Google DeepMind) | Sub-pixel bounding box localization, JSON extraction, and OCR. | Superior spatial precision. Located Tree 1 at (10%, 28%) and caught lower-right frame defect. |
| **OpenAI ChatGPT (GPT-4o)** | Omni-modal Cross-Attention (OpenAI) | High-entropy urban vehicle counting and reflection analysis. | High conversational fluency; susceptible to specular reflection glare (hallucinated "White Sedan Taxi"). |
| **Anthropic Claude 3.5 Sonnet**| Constitutional AI Reasoning (Anthropic) | Chain-of-Thought astrophysical decomposition. | Resisted "explosion of star" filename bias; accurately separated 8 diffraction spikes from gas shells. |
| **Perplexity AI (Sonar)** | Real-Time Web RAG (Perplexity) | Multi-source astronomical catalog cross-examination. | Resolved NASA (~2,000 ly) vs. ESA (~2,500 ly) conflict via Gaia EDR3 trigonometric parallax data. |
| **VS Code & HTML5/CSS3** | Local Development & Standards | Authoring interactive web showcase and reports. | Pure CSS HUD viewports, coordinate reticles, and lightbox modals without external JS. |

---

## 4. Structured Prompts Developed (Techniques 1–6)

### Technique 1: Zero-Shot vs. Explicit Constraint Enumeration
- **Initial:** `"Describe the image and count the olive trees in the atrium."`
- **Improved:** `"Perform a systematic spatial inventory of this architectural space. Enumerate all potted plants and olive trees. For each plant, explicitly specify its vertical elevation (e.g., upper balcony vs. ground-level floor), its surrounding architectural context, and whether gravity or lighting creates perceptual ambiguity. Disregard ordinary architectural assumptions."`

### Technique 2: Sub-pixel Coordinate Pinpointing & Boundary Artifact Audit
- **Initial:** `"Where are the olive trees located in this picture? Are there any artifacts?"`
- **Improved:** `"You are an expert computer vision audit system. Detect and localize all olive trees in the image by providing normalized bounding box coordinates in the format [ymin, xmin, ymax, xmax] on a 0 to 1000 integer scale. Additionally, inspect the extreme outer margins of the image canvas and report any synthetic generation defects, unrendered border lines, or black frame artifacts."`

### Technique 3: Multi-Category Object Counting & Strict JSON Extraction
- **Initial:** `"Count how many people and cars are in this Times Square photo."`
- **Improved:** `"Analyze this high-entropy night street scene. Generate a strict JSON object with exact counts for: 1. Yellow Taxis, 2. Private passenger vehicles, 3. Pedestrians (visible faces or bodies), and 4. Umbrella canopies. CRITICAL CONSTRAINT: Inspect the wet asphalt pavement; do NOT misclassify specular headlight/neon reflections as vehicle body colors. Output valid JSON only."`

### Technique 4: OCR Extraction & Anti-Hallucination Negative Guardrails
- **Initial:** `"Read all the text visible on the billboards and marquee signs."`
- **Improved:** `"Perform high-precision optical character recognition (OCR) on all marquee signage. Extract full sign text, verbatim character casing, and relative positions. CRITICAL ANTI-HALLUCINATION GUARDRAIL: If any word or character is obscured by rain, glare, or motion blur, output the token '[GARBLED/UNREADABLE]' rather than guessing or autocompleting. Provide a confidence score for each reading."`

### Technique 5: Optical vs. Astrophysical Chain-of-Thought Decomposition
- **Initial:** `"Explain what happened during the star explosion shown in this photo."`
- **Improved:** `"You are a specialized astrophysicist. Deconstruct this James Webb Space Telescope observation into two isolated analytical domains: (A) Optical Instrumentation Artifacts: Identify the diffraction spike geometry, stating the exact number of primary mirror segment spikes vs. secondary spider strut spikes. (B) Astrophysical Structures: Identify NGC 3132 (Southern Ring Nebula). Clarify whether this object is a supernova remnant or a planetary nebula, and explicitly differentiate the faint progenitor central white dwarf from the bright visual companion star."`

### Technique 6: Multi-Turn Grounding & Multi-Agency Distance Reconciliation
- **Turn 1:** `"Identify the astronomical catalog designation of this planetary nebula and describe its binary star core."`
- **Turn 2:** `"Which of the two central stars is the true progenitor of the expanding ionized gas rings, and why is it visually dimmer than its companion?"`
- **Turn 3 (External RAG):** `"Cross-examine the published distance to NGC 3132 across NASA press releases and ESA science archives. Investigate why NASA cites ~2,000 light-years whereas ESA cites ~2,500 light-years. Synthesize Gaia DR2/EDR3 parallax measurements to explain the catalog divergence."`

---

## 5. Initial Prompts vs. Improved Prompts Comparison

| Technique | Initial Prompt Failure Mode | Improved Prompt Mechanism & Result |
| :--- | :--- | :--- |
| **Technique 1** (Escher) | Missed upper-left balcony tree; assumed all plants were on floor level. | Enforced vertical elevation check; successfully enumerated both trees. |
| **Technique 2** (Coordinates) | Vague relative descriptions ("top left", "around corner"). | Provided normalized [0, 1000] bounding boxes for trees and detected synthetic black border defect. |
| **Technique 3** (Times Sq) | GPT-4o hallucinated "white sedan taxi" due to asphalt reflection glare. | Strict JSON schema separated puddle glare from vehicle hull tokens, confirming yellow cabs. |
| **Technique 4** (OCR) | Autocompleted rain-distorted letters, inventing fake Broadway show titles. | Negative constraint `[GARBLED/UNREADABLE]` suppressed autocomplete confabulation. |
| **Technique 5** (Nebula) | Filename priming bias prompted model to agree that a supernova exploded. | Decomposition separated 8 mirror diffraction spikes from gas shells, diagnosing a planetary nebula. |
| **Technique 6** (Grounding) | Accepted single static distance estimate without verifying catalog conflict. | Multi-turn query synthesized Gaia EDR3 parallax data to reconcile NASA (~2,000 ly) vs. ESA (~2,500 ly). |

---

## 6. Screenshots of AI-Generated Outputs & Practical Implementation

### 6.1 Benchmark Test Images
- **Sample 1:** M.C. Escher Atrium (`images/sample 1_Escher.jpg`)
- **Sample 2:** Times Square Rain Scene (`images/sample 2_times square.jpg`)
- **Sample 3:** Southern Ring Nebula NGC 3132 (`images/sample 3_explosion of star.png`)

### 6.2 Evidentiary Output Screenshots
- **Technique 1 (Gemini):**
  - Initial: `ScreenShots/Technique 1/prompt 1 (initial) gemini.png` (Missed balcony tree)
  - Improved: `ScreenShots/Technique 1/prompt 2 (improved) gemini.png` (Both trees enumerated)
- **Technique 2 (Gemini):**
  - Initial: `ScreenShots/Technique 2/prompt 1 (initial) gemini.png` (Vague relative prose)
  - Improved: `ScreenShots/Technique 2/prompt 2 (improved) gemini .png` (0–1000 coordinates & frame defect)
- **Technique 3 (Gemini vs. GPT-4o):**
  - Gemini Initial: `ScreenShots/Technique 3/(initial) gemini output.png`
  - Gemini Improved: `ScreenShots/Technique 3/(improved) gemini output.png` (Structured JSON)
  - ChatGPT Initial: `ScreenShots/Technique 3/(initial) chatgpt_output.png`
  - ChatGPT Improved: `ScreenShots/Technique 3/(improved) chatgpt_outputs.png` (**CAUGHT: 'White Sedan Taxi' Hallucination**)
- **Technique 4 (Gemini OCR):**
  - Initial: `ScreenShots/Technique 4/(initial) gemini_outputs.png` (Raw unconstrained OCR)
  - Improved: `ScreenShots/Technique 4/improved) gemini_output.png` (`[GARBLED/UNREADABLE]` guardrail)
- **Technique 5 (Claude 3.5 Sonnet):**
  - Initial: `ScreenShots/Technique 5/(initial) claude output.png` (Monolithic CoT)
  - Improved: `ScreenShots/Technique 5/(improved) claude output.png` (Decomposed optical vs. astrophysical)
- **Technique 6 (Claude & Perplexity):**
  - Turn 1: `ScreenShots/Technique 6/6A — Turn 1.png`
  - Turn 2: `ScreenShots/Technique 6/6B — Turn 2.png`
  - External Verification: `ScreenShots/Technique 6/6C — External Verification.png` (Gaia EDR3 citations)

---

## 7. Output Verification & Observations

### 7.1 Master Phase 3 Validation Matrix

| Technique & Model | Sample Image | Initial vs. Improved Impact | Observed Discrepancies & Hallucinations | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **Technique 1**<br>Gemini 1.5 Pro | Sample 1: Escher Atrium | Initial missed upper-left balcony tree; Improved enumerated both plants. | Zero-shot hallucinated missing foliage; explicit prompts restored accuracy. | **VERIFIED PASS** |
| **Technique 2**<br>Gemini 1.5 Pro | Sample 1: Escher Atrium | Normalized coordinates mapped Tree 1 at (10%, 28%) and Tree 2 at (92%, 88%). | Successfully detected pitch-black synthetic frame glitch on lower-right margin. | **VERIFIED PASS** |
| **Technique 3**<br>Gemini vs. GPT-4o | Sample 2: Times Square | Initial gave unparsed text; Improved enforced JSON schema separation. | **ChatGPT hallucinated a 'White Sedan Taxi'** due to wet asphalt specular glare. | **FLAWED DETECTED** |
| **Technique 4**<br>Gemini 1.5 Pro | Sample 2: Times Square | Initial autocompleted blurry letters; Improved emitted `[GARBLED/UNREADABLE]`. | Suppressed LLM hallucination of fictional Broadway musical titles above The Lion King. | **GUARDED PASS** |
| **Technique 5**<br>Claude 3.5 Sonnet | Sample 3: NGC 3132 Nebula | Deconstructed optical diffraction artifacts vs. genuine gas rings. | Disproved supernova assumption; identified 8 JWST spikes (6 mirror + 2 strut). | **VERIFIED PASS** |
| **Technique 6**<br>Claude & Perplexity | Sample 3: NGC 3132 Nebula | Audited central binary star and verified distance across space agencies. | Reconciled NASA ~2,000 ly vs. ESA ~2,500 ly catalog discrepancy via Gaia EDR3. | **VERIFIED PASS** |

### 7.2 Spotlight Case Studies: 4 Concrete Errors Caught

#### Spotlight 1: ChatGPT's "White Sedan Taxi" Specular Reflection Hallucination
In Technique 3, OpenAI's GPT-4o was tasked with classifying foreground vehicles. The model explicitly stated that a *"white sedan taxi"* was present in the lower-right foreground. Pixel inspection confirms that the vehicle is an iconic NYC yellow cab; intense specular reflections from overhead LED billboards onto the wet asphalt fooled the Vision Transformer's hue tokens.

#### Spotlight 2: Gemini's Normalized Coordinates & Generative Frame Defect
In Technique 2, zero-shot prompting failed to find the upper-left balcony tree. Applying normalized $[0, 1000]$ integer coordinate prompting forced Gemini to localize Tree 1 at `[ymin: 240, xmin: 65, ymax: 320, xmax: 135]` and Tree 2 at `[ymin: 840, xmin: 880, ymax: 920, xmax: 960]`. Crucially, Gemini also caught a pitch-black synthetic frame boundary glitch along the lower-right margin.

#### Spotlight 3: Broadway Marquee `[GARBLED/UNREADABLE]` OCR Guardrail
In Technique 4, unconstrained OCR prompting caused Gemini to hallucinate nonexistent Broadway show titles on rain-blurred signage above *"The Lion King"*. Enforcing the token `"[GARBLED/UNREADABLE]"` whenever clarity fell below threshold completely suppressed generative confabulation.

#### Spotlight 4: Southern Ring Nebula Filename Bias & Dual-Agency Distance Conflict
In Techniques 5 & 6, the test file name `sample 3_explosion of star.png` primed models to diagnose a supernova. Decomposition disproved this, confirming NGC 3132 is an expanding planetary nebula driven by a faint central white dwarf. Perplexity AI reconciled the discrepancy between NASA press releases (~2,000 light-years) and ESA archives (~2,500 light-years) by citing Gaia EDR3 trigonometric parallax measurements ($\varpi = 1.34 \pm 0.08\text{ mas}$).

---

## 8. Source Files Appendix & Local Execution Guide

### 8.1 Directory Manifest
```
Tejas_Namde_AI_Image_Analysis/
├── showcase.html                                         # Primary Visual Studio Showcase (Nike Red & Cyan Theme)
├── analyzer.html                                         # Interactive Multimodal AI Analysis & PDF Dossier Studio
├── README.md                                             # Project Overview & Evaluation Launch Documentation
├── css/
│   └── showcase.css                                      # Pure CSS3 Modular Styling for Portfolio Showcase
├── docs/
│   ├── ITM_Mini_Project_Guidelines_Generative_AI.pdf     # Official ITM Skills University Guidelines & Rubric
│   └── phase3_validation.md                              # Phase 3 Ground-Truth Validation & Hallucination Audit Matrix
├── images/
│   ├── sample 1_Escher.jpg                              # Benchmark 1: Relativity (M.C. Escher)
│   ├── sample 2_times square.jpg                        # Benchmark 2: Times Square Rain Scene
│   ├── sample 3_explosion of star.png                   # Benchmark 3: Southern Ring Nebula NGC 3132
│   └── sample_sneaker_demo.png                          # Benchmark 4: Air Jordan 1 Sneaker Deconstruction
├── reports/
│   ├── Tejas_Namde_150096726136_AI_Image_Analysis_Report.html # Formal Print-Ready University Submission Report
│   └── Tejas_Namde_150096726136_AI_Image_Analysis_Report.md   # Academic Submission Markdown Report
└── ScreenShots/
    ├── Technique 1/ (2 PNG files)                       # Zero-Shot vs. Constrained Gemini Proofs
    ├── Technique 2/ (2 PNG files)                       # Sub-Pixel Coordinates & Boundary Proofs
    ├── Technique 3/ (4 PNG files)                       # Gemini vs. GPT-4o ('White Sedan' Defect)
    ├── Technique 4/ (2 PNG files)                       # OCR Extraction & Guardrail Proofs
    ├── Technique 5/ (2 PNG files)                       # Claude 3.5 Sonnet Decomposition Proofs
    └── Technique 6/ (3 PNG files)                       # Multi-Turn Grounding & Perplexity RAG
```

### 8.2 Local Execution Guide
To inspect and test all deliverables locally:
```bash
# Launch the Visual Studio Showcase (Nike Red & White System):
open showcase.html

# Launch the Interactive AI Image Analysis Tool (Upload & PDF Export):
open analyzer.html

# Open the Formal University Report:
open reports/Tejas_Namde_150096726136_AI_Image_Analysis_Report.html
```

---

### Candidate Declaration
I hereby declare that this mini-project report and its accompanying web implementations are my original academic work conducted under the supervision of **Prof. Poonam Suresh Khanvilkar**, Department of Computer Science & Engineering, ITM Skills University.

**Tejas Anil Namde**  
Roll No: 150096726136  
B.Tech Computer Science & Engineering (2026–2030)  
ITM Skills University
