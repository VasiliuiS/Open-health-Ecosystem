# OpenHealth Atlas (v3.0) — Free Global Integrative Health Ecosystem

An open-source, 100% free-to-use, **multilingual** global health knowledge platform that unites **modern peer-reviewed medicine**, **live medical breakthroughs and clinical trials**, **official medication safety data**, and **67 evidence-graded traditional & integrative therapies** (including acupuncture, Ayurveda, TCM, Unani/Mediterranean, European phytotherapy, and mind-body practices).

Designed to deploy for **$0/month** on GitHub Pages, Cloudflare Pages, Netlify, or Vercel—connecting directly from the browser to verified public scientific APIs.

---

## What's New in v3.0

1. **7 Global Languages + Automatic RTL Mirroring (`src/i18n/`):**
   - Full UI and emergency safety localization in **English, Español, العربية (RTL), हिन्दी, 中文, Français, and עברית (RTL)**.
   - Multilingual red-flag symptom triage detects urgent symptoms in all 7 languages and displays regional emergency phone numbers.
   - Multilingual search mapping automatically translates common non-English condition searches (e.g., *מיגרנה*, *السكري*, *dolor de espalda*, *偏头痛*, *मधुमेह*) for live Europe PMC & ClinicalTrials.gov queries.
2. **Plain-Language Patient Mode vs. Clinical Mode (`src/services/plainLanguage.ts`):**
   - **Plain-Language Condition Guides (`src/data/plainLanguageConditions.json`):** Everyday-language care summaries, modern first-line care, evidence-backed traditional options, doctor-visit questions, and urgent red flags.
   - **Readable FDA Drug Summaries:** Breaks dense openFDA prescribing labels into *What it treats*, *Most important warnings*, *Key interactions*, and *Common side effects*, translating intimidating jargon inline (e.g., *hypokalemia → low potassium*).
   - **Plain-Language Study Takeaways:** Extracts conclusions from live Europe PMC abstracts and explains what each Evidence Tier means in plain words.
   - **Live Translation Ready (`edge-translator/worker.ts`):** Works out-of-the-box with zero-config Google Translate links on live English studies/labels, OR plug in `VITE_TRANSLATE_API_URL` using the included free-tier Cloudflare Workers AI template (or LibreTranslate) for seamless in-place translation.
3. **Expanded Global Traditional & Integrative Dataset (v2.0 → v3.0):**
   - **67 global therapies** and **54 verified herb-drug / therapy-drug interaction rules** with **WHO ATC therapeutic drug-class matching** via live NIH RxNorm.

---

## Live Public APIs Integrated

| Data Pillar | Live Public API | Auth Needed | What It Powers |
|---|---|---|---|
| **Modern Research & Traditional Evidence** | [Europe PMC REST API](https://europepmc.org/RestfulWebService) | None | Peer-reviewed reviews, RCTs, open-access abstracts, preprints (flagged separately), and traditional/integrative queries |
| **New Developments & Active Trials** | [ClinicalTrials.gov API v2](https://clinicaltrials.gov/data-api/api) | None | Live recruiting & active clinical trials worldwide, phases, interventions, sponsors, and locations |
| **Drug Normalization & WHO ATC Classes** | [NLM RxNorm & RxClass APIs](https://lhncbc.nlm.nih.gov/RxNav/) | None | Canonical RxCUI resolution, brand-to-generic mapping, fuzzy spelling correction, and WHO ATC class matching |
| **Official Drug Labels & Warnings** | [openFDA Drug Label API](https://open.fda.gov/apis/drug/label/) | Optional free key | FDA boxed warnings, indications, adverse reactions, precautions, and live `drug_interactions` label scanning |

---

## Quick Start (Local Development)

Requires **Node.js 18+** (Node 20 LTS recommended).

```bash
unzip openhealth-global-ecosystem-v3.zip
cd openhealth-global-ecosystem
npm install
npm test        # Runs Vitest suite (multilingual triage, ATC rules, plain-language & dataset integrity)
npm run dev     # Opens live app at http://localhost:5173
```

---

## Free Deployment ($0/month)

### Option 1: GitHub Pages (Automated CI/CD Included)
1. Push this repository to `main` on GitHub.
2. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. `.github/workflows/deploy-pages.yml` automatically runs unit tests, builds the bundle, and publishes your live global site.

### Option 2: Vercel / Netlify / Cloudflare Pages
- Build command: `npm run build` · Output directory: `dist`
- *(Optional)* Deploy `edge-translator/worker.ts` to Cloudflare Workers (free tier) and set `VITE_TRANSLATE_API_URL` for in-place live abstract translation.

---

## Medical Disclaimer

OpenHealth Atlas is an open-source educational and evidence-discovery tool (Apache 2.0). It does not provide medical diagnosis, prescriptions, or personalized medical advice. Always consult a qualified healthcare professional before starting, stopping, or combining medications, supplements, or traditional therapies.
