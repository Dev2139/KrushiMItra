# સેહત, બરકત, મુસ્કુરાહટ – AI આધારિત સ્માર્ટ ખેડૂત
# Sehat, Barkat, Mushkurahat – AI Aadhaarit Smart Khedut

**Presented by:** Zer Prathmik Shala (ઝેર પ્રાથમિક શાળા)  
**Tagline:** *Healthy Crops, Prosperous Farmers, Smiling Families. / તંદુરસ્ત પાક, સમૃદ્ધ ખેડૂત, ખુશહાલ પરિવાર.*

A **100% frontend-only**, offline-ready, bilingual (**Gujarati default** & English) React + Vite school science exhibition web application. Zero backend, zero database, zero external API calls, and zero paid services.

---

## Features & Routes (HashRouter)

- `/` — Homepage (School & project identity, global bilingual search, 3 pillars: *Sehat, Barkat, Mushkurahat*, live local dataset counts, feature cards, seasonal tips)
- `/crops` & `/crops/:id` — Crop Library (**43 Gujarat crops**) with search, category/season filters, sorting, and full crop detail pages
- `/recommendation` — Smart Crop Recommendation (Soil 40 + Season 35 + Water 25 = 100 rule-based compatibility scoring)
- `/diseases` & `/diseases/:id` — Crop Disease & Pest Finder (**32 records**) with crop, plant part, symptom matching, non-chemical care & KVK advice
- `/soil` — Soil Guide (**10 soil types**), interactive Soil pH Slider (0–14), and side-by-side Soil Comparison Tool
- `/fertilizers` — Fertilizer & Nutrient Guide (**12 nutrients**, **15 fertilizers/organic/biofertilizers**, Nutrient Deficiency Finder)
- `/irrigation` — Irrigation Guide & Calculators (Water Volume, Drip Discharge, Irrigation Duration)
- `/market-prices` — Static Educational Sample Market Price Dashboard with Recharts comparison chart (clearly labeled as sample data, not live prices)
- `/calendar` — 12-Month Gujarat Farming Calendar (Kharif, Rabi, Zaid)
- `/calculators` — Profit, Seed Quantity, Land Area Converter (with optional custom Vigha), Fertilizer Quantity, Break-Even Price, Plant Population
- `/schemes` — Government Schemes & Farmer Helplines (PM-KISAN, PMFBY, Soil Health Card, KCC, i-Khedut, PM-KUSUM, etc.)
- `/knowledge` & `/knowledge/:id` — Farming Knowledge Library (**15 bilingual articles**)
- `/science` — Science Exhibition Mode (Workflow diagram, interactive scoring demo, agronomy & math)
- `/about` — About Zer Prathmik Shala & Project

---

## Running Locally

```powershell
cd client
npm install
npm run dev
```

Or from the project root:
```powershell
npm run dev
```

## Production Build & Preview

```powershell
cd client
npm run build
npm run preview
```

## Running Unit Tests

```powershell
cd client
npm test
```
