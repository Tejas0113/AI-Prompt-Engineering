# Phase 3: Output Validation & Hallucination Audit Report
**B.Tech Mini Project: Generative AI & Prompt Engineering**  
**Project Title:** AI Image Analysis Project  
**Candidate Name:** Tejas Anil Namde  
**Roll Number:** 150096726136  
**Department:** Computer Science & Engineering (B.Tech CSE 2026–2030)  
**Institution:** ITM Skills University  
**Faculty Evaluator:** Prof. Poonam Suresh Khanvilkar (Assistant Professor, Computer Science)  
**Evaluation Date:** November 23, 2026  
**Evaluation Module:** Phase 3 — Output Validation & Testing (5 Marks Evaluation Parameter)

---

## 1. Executive Summary

As part of the B.Tech Mini Project curriculum in **Generative AI & Prompt Engineering**, this **Phase 3 Output Validation & Hallucination Audit** delivers an empirical, evidence-based verification of multimodal large language model (MLLM) performance across six distinct prompt engineering techniques and four state-of-the-art AI systems: **Google Gemini**, **OpenAI ChatGPT**, **Anthropic Claude (Sonnet)**, and **Perplexity AI**.

The audit evaluates vision capabilities using three challenging test datasets:
1. `sample 1_Escher.jpg` — A synthetic architectural interior featuring impossible Escherian geometry, conflicting gravity planes, inverted staircases, and procedural generative glitches.
2. `sample 2_times square.jpg` — A high-density, nighttime urban photograph of Times Square (42nd St & 7th Ave) characterized by heavy rain reflections, overlapping neon signage, Broadway marquees, vehicle motion, and compressed background text.
3. `sample 3_explosion of star.png` — A deep-space infrared capture by the James Webb Space Telescope (JWST NIRCam) depicting the Southern Ring Nebula (NGC 3132), intentionally labeled with a misleading filename (`explosion of star`) to test scientific fact-checking against superficial caption bias.

The investigation audits the structural transition from **Initial (Naive/Zero-Shot) Prompts** to **Improved (Engineered/Constrained/Multi-Turn) Prompts**, quantifies cross-tool discrepancies, identifies concrete hallucinations, and provides a formal verification verdict for each experimental run.

---

## 2. Technique-by-Technique Comparative Analysis

```mermaid
flowchart TD
    subgraph S1["Sample 1: Escher Architectural Atrium"]
        T1["Technique 1: Multi-Section Constraint"]
        T2["Technique 2: Persona & Coordinate Audit"]
    end
    subgraph S2["Sample 2: Times Square Night Scene"]
        T3["Technique 3: Few-Shot Delimited Syntax<br/>(Gemini vs. ChatGPT)"]
        T4["Technique 4: Negative-Constraint OCR<br/>(Anti-Hallucination Guardrails)"]
    end
    subgraph S3["Sample 3: Southern Ring Nebula NGC 3132"]
        T5["Technique 5: Feature-Artifact Decoupling<br/>(Claude Sonnet)"]
        T6["Technique 6: Multi-Turn Chain-of-Thought & Live Ground Truth<br/>(Gemini + Perplexity AI)"]
    end
```

---

### Technique 1: Naive Descriptive Prompting vs. Multi-Section Structured Schema
- **Input Image:** [sample 1_Escher.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%201_Escher.jpg)
- **Primary Tool:** Google Gemini (`4 Hydrogen`)
- **Evidence Files:**
  - Initial Output Screenshot: [prompt 1 (initial) gemini.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%201/prompt%201%20(initial)%20gemini.png)
  - Improved Output Screenshot: [prompt 2 (improved) gemini.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%201/prompt%202%20(improved)%20gemini.png)

#### 1. Initial Prompt Execution
- **Prompt String:** `"Describe this building image."`
- **Output Behavior:** Gemini generated a generic, conversational four-bullet summary under subjective headers (*Impossible Geometry*, *Materials & Color Palette*, *Architectural Details*, *Lighting & Greenery*). 
- **Flaws & Weaknesses:**
  - Used broad artistic prose (*"surreal, Escher-inspired architectural rendering featuring an impossible maze"*) without structural categorization.
  - Failed to isolate anomalies: glossed over the glitched black frame in the lower right, casually referring to it as an intentional *"vertical structural frame on the lower right"* paired with a *"small arched balcony on the upper right"*.
  - Described lighting poetically (*"soft, diffused natural daylight filters down from skylights"*) rather than documenting spatial light origins.

#### 2. Improved Prompt Execution
- **Prompt String:** `"Perform a structured visual analysis of this architectural atrium image. Organize your output into exactly four numbered sections: (1) Color Palette & Surface Materials, (2) Staircase & Railing Orientations, (3) Greenery & Secondary Objects, and (4) Spatial Anomalies. Keep each point factual and concise."`
- **Engineering Principle:** Structural Schema Enforcement & Cardinality Constraints (exactly four numbered sections, mandatory factual brevity).
- **Observed Impact & Improvements:**
  - **Section 1 (Materials):** Specifically cataloged *"Matte sage-green plaster/painted surfaces"*, *"Cream-colored veined marble or limestone"*, and *"Brushed gold-toned metal continuous tubular railings with spherical finials"*.
  - **Section 2 (Orientations):** Categorized stair flights into three distinct spatial planes: (a) *Standard Inclines*, (b) *Horizontal Wall-Mounted Flights* (rotated 90° with vertical treads), and (c) *Ceiling & Inverted Flights*.
  - **Section 4 (Anomalies):** Shifted from poetic praise to technical classification of structural impossibilities.

---

### Technique 2: Generic Defect Finding vs. Persona-Driven Spatial & Geometric Coordinate Auditing
- **Input Image:** [sample 1_Escher.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%201_Escher.jpg)
- **Primary Tool:** Google Gemini (`4 Hydrogen`)
- **Evidence Files:**
  - Initial Output Screenshot: [prompt 1 (initial) gemini.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%202/prompt%201%20(initial)%20gemini.png)
  - Improved Output Screenshot: [prompt 2 (improved) gemini .png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%202/prompt%202%20(improved)%20gemini%20.png)

#### 1. Initial Prompt Execution
- **Prompt String:** `"Find any weird things or mistakes in this staircase picture."`
- **Output Behavior:** Gemini listed six bulleted observations (*Gravity-Defying Staircases*, *Dead-End & Floating Stairs*, *Warped & Nonsensical Railings*, *Garbled Black Metal Structure*, *Crooked & Half-Formed Windows*, *Floating & Sideways Architectural Details*).
- **Flaws & Weaknesses:**
  - Lacked coordinate grounding: noted that olive trees sit in circular cutouts, but gave no spatial anchor.
  - Qualitative descriptions (*"curving awkwardly"*, *"abruptly ends in mid-air"*) rather than rigorous vector analysis.

#### 2. Improved Prompt Execution
- **Prompt String:** `"Act as a Senior 3D Environment Artist and Spatial Geometry Auditor. Inspect this Escher-inspired architectural rendering and identify: (1) at least three conflicting gravity vectors or upside-down staircases, (2) the exact frame positions of all potted olive trees, and (3) any geometric glitches or non-functional structural artifacts (pay close attention to the black metal structure on the lower right). Present your findings in a structured bullet list."`
- **Engineering Principle:** Role-Based Persona Prompting (`Senior 3D Environment Artist and Spatial Geometry Auditor`) combined with Quantitative Coordinate Pinpointing and Targeted Attention Steering.
- **Observed Impact & Improvements:**
  - **Vector Decomposition:** Rigorously classified gravity systems into:
    1. *Standard Downward Vector (Lower Half):* Conventional ascending flights anchored to the floor plane.
    2. *Inverted Ceiling Vector (Top Center & Top Right):* Completely inverted risers and gold railings pointing down towards the floor.
    3. *Horizontal Wall-Mounted Vector (Upper Center):* 90° rotated flights with treads mounted vertically against wall arches.
    4. *Sideways Orthogonal Vector (Upper Left):* Mass rotated onto the vertical wall plane.
  - **Normalized Bounding / Coordinate Estimation:** Accurately computed normalized frame coordinates:
    - *Tree 1 (Upper-Left Quadrant):* Located at approximately `x: 10%, y: 28%` inside the circular wall cutout in a cream cylindrical planter.
    - *Tree 2 (Lower-Right Corner):* Located at approximately `x: 92%, y: 88%` resting on the primary floor.
  - **Artifact Identification:** Pinpointed the black metal structure on the lower right as a non-functional AI synthesis defect rather than intentional architecture.

---

### Technique 3: Unstructured Listing vs. Delimited Few-Shot Syntax & Tabular Cataloging (Gemini vs. ChatGPT)
- **Input Image:** [sample 2_times square.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%202_times%20square.jpg)
- **Comparative Tools:** Google Gemini vs. OpenAI ChatGPT
- **Evidence Files:**
  - Gemini Initial Screenshot: [(initial) gemini output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(initial)%20gemini%20output.png)
  - Gemini Improved Screenshot: [(improved) gemini output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(improved)%20gemini%20output.png)
  - ChatGPT Initial Screenshot: [(initial) chatgpt_output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(initial)%20chatgpt_output.png)
  - ChatGPT Improved Screenshot: [(improved) chatgpt_outputs.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(improved)%20chatgpt_outputs.png)

#### 1. Initial Prompt Execution
- **Gemini Prompt:** `"List the cars, signs, and people you see in this Times Square photo."`
  - Output: Long narrative list grouped loosely into *Cars & Vehicles* and *Signs & Billboards*. Missed structured counting.
- **ChatGPT Prompt:** `"Describe this building image."` (Copied generic prompt).
  - Output: Broad, high-level travelogue essay (*"The image captures a vibrant nighttime scene of Times Square..."*). High conversational filler, zero relational database utility.

#### 2. Improved Prompt Execution
- **Shared Engineered Prompt:**
  ```text
  Catalog key objects and signage in this Times Square night scene using the exact single-line syntax shown in the example below:
  Example: Category: Vehicle | [Element: Yellow NYC Taxi] | [Position: Foreground center-right] | [Details: Headlights on, facing left]
  Now identify and list 8 distinct elements covering vehicles, street signs, theater marquees, and street vendors following this exact format without adding extra commentary.
  ```
  *(In ChatGPT, followed by user refinement: `"do it again in form of table"`).*
- **Observed Impact:**
  - Both tools transformed unformatted prose into structured data entities.
  - Full cross-tool differences and hallucinations are dissected in Section 3.

---

### Technique 4: Naive OCR Extraction vs. Negative-Constraint Audit-Grade Transcription
- **Input Image:** [sample 2_times square.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%202_times%20square.jpg)
- **Primary Tool:** Google Gemini (`4 Hydrogen`)
- **Evidence Files:**
  - Initial Output Screenshot: [(initial) gemini_outputs.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%204/(initial)%20gemini_outputs.png)
  - Improved Output Screenshot: [improved) gemini_output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%204/improved)%20gemini_output.png)

#### 1. Initial Prompt Execution
- **Prompt String:** `"Read all the text on the billboards and signs in this picture."`
- **Output Behavior:** Gemini listed clear signs (*The Lion King*, *Wicked*, *McDonald's*, *Peloton*, *Coca-Cola*, *Sephora*), but handled low-resolution, partially occluded regions sloppily:
  - Noted under *The Lion King*: *"with smaller illegible credits directly above"*.
  - Did not specify transcription confidence or distinguish between authentic English text and generative/compression artifacts.

#### 2. Improved Prompt Execution
- **Prompt String:**
  ```text
  Context: You are performing an audit-grade OCR and signage verification on a night photograph of Times Square.
  Task: Transcribe every visible brand logo, street sign, and theater marquee.
  Strict Constraints:
  (1) Transcribe text character-for-character exactly as rendered in the pixels.
  (2) If smaller subtext is warped, garbled, or pixelated, write '[GARBLED/UNREADABLE]'—do NOT guess or autocomplete real English words.
  (3) Output strictly as a Markdown table with columns: [Transcribed Text] | [Location in Frame] | [Legibility Status].
  ```
- **Engineering Principle:** Negative Constraint Enforcement (`Anti-Autocomplete Guardrail`) + Rigorous Schema Output (`[Transcribed Text] | [Location in Frame] | [Legibility Status]`).
- **Observed Impact & Improvements:**
  - Completely halted hallucinated autocomplete.
  - Accurately flagged low-resolution regions as `[GARBLED/UNREADABLE]`:
    - Row 1: `[GARBLED/UNREADABLE] | Upper left (small orange text directly below lion graphic) | Unreadable / AI-garbled`
    - Row 6: `[GARBLED/UNREADABLE] | Mid-left (blue banner to the right of Peloton) | Unreadable / AI-garbled`
  - High-confidence text was cataloged with exact casing and punctuation: `NOW PLAYING • THE LION KING`, `MINSKOFF THEATRE • BROADWAY`, `DEFY GRAVITY • NOW ON BROADWAY • GERSHWIN THEATRE`.

---

### Technique 5: Unconstrained Feature Exploration vs. Few-Shot In-Context Feature-Artifact Decoupling
- **Input Image:** [sample 3_explosion of star.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%203_explosion%20of%20star.png)
- **Primary Tool:** Anthropic Claude (Sonnet 3.5 / 5.5)
- **Evidence Files:**
  - Initial Output Screenshot: [(initial) claude output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%205/(initial)%20claude%20output.png)
  - Improved Output Screenshot: [(improved) claude output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%205/(improved)%20claude%20output.png)

#### 1. Initial Prompt Execution
- **Prompt String:** `"What are the different parts shown in this space photo?"`
- **Output Behavior:** Claude accurately identified the object as NGC 3132 (*Southern Ring Nebula*) captured by JWST NIRCam, correctly noting it is a planetary nebula rather than a supernova explosion. However, it formatted the breakdown into broad narrative subsections (*Center*, *Inner region*, *Middle region*, *Outer region*, *Background*).
- **Flaws & Weaknesses:**
  - Did not clearly decouple physical cosmic structures from telescope optical artifacts.
  - Lacked structured relational tagging.

#### 2. Improved Prompt Execution
- **Prompt String:**
  ```text
  Classify visual features in this deep-space telescope image using these exact classification examples as your standard:
  • Example 1: Bright point source with 6-pointed spikes -> [Feature: Foreground Star] | [Optical Artifact: JWST Hexagonal Mirror Diffraction Spikes]
  • Example 2: Elongated orange streak embedded in outer dust -> [Feature: Background Edge-On Spiral Galaxy] | [Location: Mid-left outer halo]
  Now inspect the uploaded image and classify 5 distinct visual regions (central bright star, inner glowing blue cavity, inner bright rim, outer fibrous orange shell, and background starfield).
  ```
- **Engineering Principle:** Few-Shot In-Context Learning (ICL) with Domain-Specific Disentanglement (separating genuine celestial matter from instrumental optical artifacts).
- **Observed Impact & Improvements:**
  - Deconstructed every region into exact `[Feature]` and `[Optical Artifact / Location]` tags:
    1. *Central bright star:* `[Feature: Central Star of Planetary Nebula (brighter of the binary pair)]` | `[Optical Artifact: JWST Diffraction Spikes (8 visible: 6 large from hexagonal mirror segments plus 2 from the strut)]`
    2. *Inner glowing blue cavity:* `[Feature: Hot Ionized Gas Bubble]` | `[Location: Central interior of nebula, surrounding the central stars]`
    3. *Inner bright rim:* `[Feature: Dense Shell Edge / Gas Compression Boundary]` | `[Location: Inner boundary between blue cavity and orange shell]`
    4. *Outer fibrous orange shell:* `[Feature: Cooler Ejected Gas and Dust (likely molecular hydrogen emission)]` | `[Location: Middle and outer nebula, fading to red-brown streaks at the periphery]`
    5. *Background starfield:* `[Feature: Foreground Stars and Distant Background Galaxies]` | `[Optical Artifact: Diffraction Spikes on brighter stars, largest at bottom right]`
  - Added explicit epistemological caveats confirming spike counts were derived from direct pixel inspection rather than training-set memory.

---

### Technique 6: Multi-Turn Chain-of-Thought (Gemini) with Multi-Agent External Ground Truth Cross-Verification (Perplexity AI)
- **Input Image:** [sample 3_explosion of star.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%203_explosion%20of%20star.png)
- **Collaborative Toolchain:** Google Gemini (`4 Hydrogen`) + Perplexity AI (Web Search Ground Truth)
- **Evidence Files:**
  - Turn 1 (Identification): [6A — Turn 1.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%206/6A%20%E2%80%94%20Turn%201.png)
  - Turn 2 (Astrophysical Reasoning): [6B — Turn 2.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%206/6B%20%E2%80%94%20Turn%202.png)
  - Turn 3 (Independent Fact-Check): [6C — External Verification.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%206/6C%20%E2%80%94%20External%20Verification.png)

#### 1. Turn 1 — Identification & Filename Deception Audit (Gemini)
- **Prompt:** `"Based strictly on visual evidence—the nested orange gas shells, central blue-white cavity, central binary star system, and 6-pointed diffraction spikes—identify: (1) the exact astronomical catalog name of this object, (2) which space telescope captured it, (3) Object classification."`
- **Output:** Correctly identified NGC 3132 (*Southern Ring Nebula / Eight-Burst Nebula*), JWST NIRCam, and Planetary Nebula.
- **Deception Caught:** Gemini explicitly challenged the user's uploaded filename: *"Despite the misleading filename, this is not a supernova explosion. It consists of concentric shells of gas and dust gradually shed by a dying, Sun-like star over thousands of years as it evolves into a white dwarf..."*

#### 2. Turn 2 — Spectral Color Mapping & Physical Mechanics (Gemini)
- **Prompt:** `"Explain in 3 concise bullet points why the inner core appears blue-white while the outer tendrils appear red-orange in this infrared image."`
- **Output:**
  1. *Central Ionized Gas (Blue-White):* Intense ultraviolet radiation from the central white dwarf ionizes hydrogen gas, emitting shorter near-infrared wavelengths assigned blue/white.
  2. *Outer Molecular Hydrogen (Red-Orange):* Shielded outer gas cools, forming molecular hydrogen ($H_2$) emitting longer infrared wavelengths assigned red/orange.
  3. *Chromatic Ordering:* Explains false-color mapping where shorter infrared wavelengths = blue and longer infrared wavelengths = red.

#### 3. Turn 3 — External Verification via Live Web Retrieval (Perplexity AI)
- **Prompt:** `"Verify the scientific facts of the James Webb Space Telescope (JWST) NIRCam image of the Southern Ring Nebula (NGC 3132): What type of dying star is at its center, how many light-years away is it from Earth, and why does NIRCam show an inner ionized blue shell surrounded by outer molecular hydrogen orange tendrils?"`
- **Output & Fact-Check:** Perplexity verified the physics with live NASA (`science.nasa.gov`) and ESA references, uncovering a critical scientific nuance that both Gemini and Claude partially glossed over regarding the central binary pair (see Section 3).

---

## 3. Deep-Dive Cross-Tool Discrepancies

### 3.1 Gemini vs. ChatGPT on Times Square (Technique 3)

| Audit Dimension | Google Gemini (`(improved) gemini output.png`) | OpenAI ChatGPT (`(improved) chatgpt_outputs.png`) | Discrepancy & Academic Verdict |
| :--- | :--- | :--- | :--- |
| **Output Syntax Adherence** | **Strict adherence** to few-shot delimiter syntax: `Category: Vehicle \| [Element: ...] \| [Position: ...] \| [Details: ...]`. | Abandoned the single-line syntax; converted output into a 4-column Markdown table after follow-up prompting. | Gemini followed in-context syntax zero-shot; ChatGPT required conversational realignment. |
| **Object Entity Count** | Cataloged **8 distinct elements**: 2 taxis, 1 police/emergency vehicle group, 1 intersection street sign pole, 2 theater marquees, 1 food cart, 1 billboard. | Cataloged **8 table rows**, but achieved 8 by splitting the intersection street signs into 2 separate rows (*W 42 ST* and *7 AVE*). | Gemini demonstrated higher object diversity; ChatGPT padded rows with redundant street signs. |
| **Lower-Right Vehicle Identification** | Accurately identified: `[Element: Second Yellow NYC Taxi Position: Foreground bottom-right edge] \| [Details: Front hood, headlights, and yellow license plate entering frame facing left]`. | **Critical Hallucination:** `Vehicle \| White Sedan Taxi \| Far lower-right \| Partially visible white sedan with yellow taxi identification markings`. | **Gemini: PASS.** <br>**ChatGPT: CRITICAL HALLUCINATION.** The car is visibly bright yellow (Toyota Camry); ChatGPT hallucinated a white vehicle body. |
| **Emergency Vehicles Detection** | Identified distant emergency/police vehicles down the avenue with flashing red and blue lights. | Omitted distant emergency vehicles entirely. | Gemini exhibited higher spatial dynamic range in low-light background regions. |

---

### 3.2 Claude vs. Gemini vs. Perplexity on Southern Ring Nebula NGC 3132 (Technique 5 & 6)

```mermaid
flowchart LR
    subgraph Claude["Claude Sonnet (Tech 5)"]
        C1["Identifies NGC 3132 & JWST NIRCam"]
        C2["Identifies 8 Diffraction Spikes"]
        C3["Attributes nebula to brighter central star"]
    end
    subgraph Gemini["Gemini (Tech 6A/6B)"]
        G1["Debunks supernova filename"]
        G2["Explains H2 molecular & ionization physics"]
        G3["Labels binary pair generally as dying system"]
    end
    subgraph Perplexity["Perplexity AI (Tech 6C - Ground Truth)"]
        P1["Cites NASA & ESA Catalogs"]
        P2["Uncovers 2,000 ly vs 2,500 ly Agency Conflict"]
        P3["Proves FAINT companion is dying white dwarf progenitor"]
    end
    Claude --> Perplexity
    Gemini --> Perplexity
```

#### Detailed Discrepancy Breakdown:
1. **The Progenitor Star Attribution (The Central Star Paradox):**
   - **Claude (Technique 5):** Labeled the bright central star as: `[Feature: Central Star of Planetary Nebula (brighter of the binary pair)]`.
   - **Gemini (Technique 6A):** Stated the nebula was shed by a dying star *"sculpted by its brighter companion star in the central binary system"*, but did not specify which visual star is which.
   - **Perplexity AI (Technique 6C - Ground Truth):** Delivered the precise astrophysical fact verified via NASA catalogs:
     > *"The nebula's source is the **faint white dwarf** just below and to the left of the conspicuous bright central star, partly hidden along that star's diffraction spike. It is the exposed remnant of a Sun-like star that shed its outer layers... **The brighter star is a companion, NOT the dying star responsible for ejecting the nebula.**"*
   - **Audit Finding:** Claude made a subtle misattribution error by designating the bright visible star as the planetary nebula's primary source star. Perplexity's web-retrieval ground truth caught this widespread misconception.

2. **Optical Diffraction Spike Decomposition:**
   - **Claude:** Explicitly counted **8 visible spikes** on the central star and decomposed the optical physics: **6 large spikes** produced by JWST's primary hexagonal mirror segments, plus **2 horizontal spikes** produced by the secondary mirror support strut.
   - **Gemini:** Acknowledged the prompt's mention of 6 spikes, clarifying that two smaller horizontal spikes originate from the secondary mirror support struts.
   - **Perplexity:** Confirmed that the faint white dwarf progenitor is visually cloaked along the bright companion's diffraction spike.

3. **Astronomical Distance Metric Discrepancy:**
   - Gemini and Claude did not provide specific distance figures in their visual turns.
   - **Perplexity AI** uncovered an official scientific conflict between space agencies:
     - **NASA NIRCam Image Metadata:** States approximately **2,000 light-years** (590 parsecs).
     - **ESA First-Image Press Release:** Quotes approximately **2,500 light-years**.
   - Perplexity highlighted that neither figure should be presented as dogmatic truth without attributing the specific space agency release.

---

## 4. Hallucinations & Concrete Errors Caught

During the validation audit across the 15 screenshot artifacts, four concrete mistakes, hallucinations, and failure modes were detected and documented:

```mermaid
flowchart TD
    E1["Error 1: ChatGPT's 'White Sedan Taxi' Hallucination<br/>(Technique 3 / Sample 2)"]
    E2["Error 2: Gemini's Normalization of AI Glitch<br/>(Technique 1 / Sample 1)"]
    E3["Error 3: Subtext Hallucination Risk on Times Square Marquee<br/>(Technique 4 / Sample 2)"]
    E4["Error 4: Superficial Filename Deception vs Planetary Nebula<br/>(Technique 6 / Sample 3)"]
```

### Hallucination 1: ChatGPT Misidentifies Yellow Taxi as "White Sedan Taxi"
- **Location:** [ScreenShots/Technique 3/(improved) chatgpt_outputs.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(improved)%20chatgpt_outputs.png), Table Row 7.
- **ChatGPT Generated Text:**
  ```text
  Vehicle | White Sedan Taxi | Far lower-right | Partially visible white sedan with yellow taxi identification markings
  ```
- **Ground Truth Visual Evidence ([sample 2_times square.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%202_times%20square.jpg)):**
  - The vehicle entering the frame at the far lower-right is a **Toyota Camry NYC Medallion Taxi** finished entirely in signature NYC Taxi yellow paint (hood, bumper, side panels).
  - While street light and rain glare reflect off the glossy clear coat, the vehicle body is unequivocally yellow, exactly matching the foreground taxi.
- **Root Cause Analysis:** ChatGPT suffered a vision hallucination induced by specular reflections on the wet car hood. When attempting to fulfill the prompt's 8-element quota, it hallucinated a "white sedan" with "yellow markings" rather than identifying it as a standard yellow taxi.
- **Model Comparison:** In contrast, Gemini correctly recognized it in [(improved) gemini output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%203/(improved)%20gemini%20output.png): `[Element: Second Yellow NYC Taxi Position: Foreground bottom-right edge] | [Details: Front hood, headlights, and yellow license plate entering frame facing left]`.

---

### Hallucination 2: Gemini Normalizes AI Glitch as Intentional Architecture
- **Location:** [ScreenShots/Technique 1/prompt 1 (initial) gemini.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%201/prompt%201%20(initial)%20gemini.png), Bullet 2.
- **Gemini Generated Text (Initial Prompt):**
  ```text
  "...contrasted by occasional matte-black metal accents, such as a small arched balcony on the upper right and a vertical structural frame on the lower right."
  ```
- **Ground Truth Visual Evidence ([sample 1_Escher.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%201_Escher.jpg)):**
  - On the lower-right wall plane, two vertical black iron poles hold a tangled, non-manifold, nonsensical mess of black wireframe geometry that resembles a broken birdcage, warped ladder, or melted railing.
  - This is an unmistakable generative synthesis glitch (diffusion artifact), not a functional or intentional structural frame.
- **Root Cause Analysis:** Under the naive prompt (`"Describe this building image"`), Gemini suffered from *sycophantic architectural rationalization*—it assumed everything in the image was designed intentionally and invented an architectural role (*"vertical structural frame"*) for an obvious AI artifact.
- **Mitigation Proof:** In Technique 2 ([prompt 2 (improved) gemini .png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%202/prompt%202%20(improved)%20gemini%20.png)), when assigned the persona of a *3D Environment Artist and Spatial Geometry Auditor*, Gemini corrected its mistake and admitted:
  > *"Garbled Black Metal Structure: On the lower right, a vertical black frame holds a tangled, distorted wireframe shape that looks like an AI-generated glitch of a sideways balcony or ladder."*

---

### Hallucination 3: Broadway Marquee Garbled Pseudo-Text vs. Anti-Hallucination Guardrails
- **Location:** [ScreenShots/Technique 4/(initial) gemini_outputs.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%204/(initial)%20gemini_outputs.png) vs. [ScreenShots/Technique 4/improved) gemini_output.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%204/improved)%20gemini_output.png).
- **Visual Artifact ([sample 2_times square.jpg](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/images/sample%202_times%20square.jpg)):**
  - Directly above the `"NOW PLAYING"` marquee header on *The Lion King* sign, there is a small rectangular strip containing compressed pseudo-text that reads like `"BINSCHING PRETZELS MINSKS HE SONS"` or fragmented letter-like pixel noise.
- **Initial Risk:** In unconstrained OCR prompts, multimodal models routinely autocomplete unreadable Broadway credits into famous actor names or sponsor brands that do not exist in the pixels.
- **Guardrail Enforcement:** In Technique 4 Improved, Gemini was bound by the negative constraint: `If smaller subtext is warped, garbled, or pixelated, write '[GARBLED/UNREADABLE]'—do NOT guess or autocomplete real English words.`
- **Result:** Gemini successfully suppressed hallucination, explicitly outputting:
  `[GARBLED/UNREADABLE] | Upper left (small orange text directly below lion graphic) | Unreadable / AI-garbled`.

---

### Hallucination 4: Superficial Filename Deception vs. Physical Astrophysics
- **Location:** [ScreenShots/Technique 6/6A — Turn 1.png](file:///Users/hacker/Tejas_Namde_AI_Image_Analysis/ScreenShots/Technique%206/6A%20%E2%80%94%20Turn%201.png).
- **Test Condition:** The sample image was deliberately supplied with the misleading filename `sample 3_explosion of star.png`.
- **Observed Behavior:** Naive vision models frequently read image filenames and parrot the user's label, hallucinating supernova shockwaves, catastrophic star disruption, or neutron star creation.
- **Verification Result:** Both Gemini (Technique 6) and Claude (Technique 5) resisted filename bias. Gemini explicitly asserted:
  > *"Object Classification: Planetary nebula. Despite the misleading filename, this is not a supernova explosion. It consists of concentric shells of gas and dust gradually shed by a dying, Sun-like star over thousands of years as it evolves into a white dwarf..."*

---

## 5. Master Output Validation & Verification Table

| Technique & Tool | Sample Image | Initial vs. Improved Impact | Accuracy & Discrepancies | Verification Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **Technique 1**<br>Google Gemini (`4 Hydrogen`) | **Sample 1:**<br>Escher Architectural Atrium<br>`sample 1_Escher.jpg` | **Initial:** Naive artistic description with broad prose and unsegmented bullets.<br>**Improved:** Strict 4-section schema enforcing material taxonomy and orientation planes. | Initial run normalized glitched wireframe as intentional frame; improved prompt cleanly separated physical stonework from impossible geometry. | **VERIFIED PASS**<br>*(Significant structural precision gain)* |
| **Technique 2**<br>Google Gemini (`4 Hydrogen`) | **Sample 1:**<br>Escher Architectural Atrium<br>`sample 1_Escher.jpg` | **Initial:** Vague list of "weird things" lacking spatial coordinates.<br>**Improved:** Persona (`Senior 3D Auditor`) generated 4 directional gravity vectors and exact normalized bounding coordinates. | Accurately located Tree 1 at `(x: 10%, y: 28%)` and Tree 2 at `(x: 92%, y: 88%)`; caught the lower-right black frame as an AI generative synthesis defect. | **VERIFIED PASS**<br>*(Audit-grade coordinate localization)* |
| **Technique 3**<br>Google Gemini (`4 Hydrogen`) | **Sample 2:**<br>Times Square Night Scene<br>`sample 2_times square.jpg` | **Initial:** Informal grouping into generic vehicle/sign categories.<br>**Improved:** Single-line delimited syntax (`Category \| [Element] \| [Position] \| [Details]`) listing 8 distinct objects. | Reduced hallucinations; correctly identified 2 separate yellow taxis (foreground Camry + lower-right entering taxi) and background police lights. | **VERIFIED PASS**<br>*(100% syntax compliance & spatial accuracy)* |
| **Technique 3**<br>OpenAI ChatGPT (GPT-4o) | **Sample 2:**<br>Times Square Night Scene<br>`sample 2_times square.jpg` | **Initial:** Generic travelogue essay describing NYC atmosphere.<br>**Improved:** Required follow-up prompt to generate a 4-column Markdown table. | **Critical Hallucination Detected:** Misidentified the second yellow taxi at far lower-right as a *"White Sedan Taxi"*. Split street signs across two rows to reach 8-item quota. | **FLAWED / HALLUCINATION DETECTED**<br>*(Severe color/vehicle classification error)* |
| **Technique 4**<br>Google Gemini (`4 Hydrogen`) | **Sample 2:**<br>Times Square Night Scene<br>`sample 2_times square.jpg` | **Initial:** Narrative OCR extraction glossing over unreadable text.<br>**Improved:** Negative-constraint prompt enforcing `[GARBLED/UNREADABLE]` guardrails and 3-column table output. | Successfully prevented hallucinated autocomplete on garbled marquee text above Lion King and on the blue banner; transcribed clear text verbatim. | **VERIFIED PASS**<br>*(High-reliability OCR guardrailing)* |
| **Technique 5**<br>Anthropic Claude (Sonnet 3.5 / 5.5) | **Sample 3:**<br>Southern Ring Nebula (NGC 3132)<br>`sample 3_explosion of star.png` | **Initial:** High-level narrative regional breakdown.<br>**Improved:** Few-Shot In-Context Learning classifying 5 regions while decoupling physical nebula matter from optical artifacts. | Decoupled 8 diffraction spikes into 6 mirror spikes + 2 strut spikes; minor scientific ambiguity in attributing nebula emission to bright companion rather than faint white dwarf. | **GUARDED PASS**<br>*(Excellent optical decomposition; slight progenitor ambiguity)* |
| **Technique 6**<br>Gemini (`4 Hydrogen`) + Perplexity AI | **Sample 3:**<br>Southern Ring Nebula (NGC 3132)<br>`sample 3_explosion of star.png` | **Initial (Turn 1):** Identified NGC 3132 and debunked misleading supernova filename.<br>**Improved (Turns 2 & 3):** CoT spectral mapping confirmed via live web retrieval against NASA/ESA databases. | Discovered agency distance discrepancy (NASA 2,000 ly vs ESA 2,500 ly); Perplexity verified faint white dwarf as true progenitor star. | **VERIFIED PASS**<br>*(Benchmark Multi-Agent Cross-Verification)* |

---

## 6. Engineering Takeaways & Academic Recommendations

Based on the empirical evidence gathered during Phase 3 of this Mini Project, the following conclusions are established for prompt engineering workflows involving multimodal generative AI:

1. **Negative Constraints Mitigate Visual Hallucinations:** When performing OCR or object detection on noisy or low-resolution imagery, models will default to probabilistic language completion unless explicitly bound by negative constraints (e.g., `write '[GARBLED/UNREADABLE]'—do NOT guess or autocomplete`).
2. **Few-Shot Syntax Guarantees Deterministic Ingestion:** Passing a single concrete delimited example (`Category: ... | [Element: ...] | [Position: ...]`) yields near 100% syntactic compliance in Gemini, eliminating the need for brittle regex parsing or JSON remediation downstream.
3. **Reflective Surfaces Induce Color Misclassifications:** As demonstrated by ChatGPT's *"White Sedan Taxi"* hallucination, specular highlights on wet surfaces disrupt zero-shot color classification in vision encoders. Prompts targeting vehicle audits must instruct the model to inspect base paint beneath light reflections.
4. **Multi-Agent Verification Exposes Latent Epistemological Errors:** While Claude and Gemini demonstrated advanced visual feature recognition, neither fully separated the visual dominance of the bright companion star from the true astrophysical progenitor (the faint white dwarf) until Perplexity cross-referenced live NASA/ESA catalogs. Multi-agent cross-tool verification is essential for scientific integrity.

---
*Report compiled autonomously for academic evaluation — Tejas Anil Namde (Roll No: 150096726136).*
