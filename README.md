# CutTrack — photo-first calorie diary

A Vercel-ready Next.js app based on the uploaded **Calorie Tracker - 1 June 2026.xlsx** workbook.

## What's included
- Photo upload / phone camera capture, with AI meal identification and estimated portion, calories, protein, carbs and fat.
- Review and edit every estimate before adding it to the diary. Food photos cannot reliably reveal hidden oil, ingredients or exact portion weights, so estimates are explicitly approximate.
- Daily calorie and protein dashboard; editable goals (workbook defaults: 1,800 kcal and 128 g protein).
- Breakfast, lunch, dinner and snack diary with per-meal totals.
- Weight logging, a 100-day progress view and 7-day calorie rhythm.
- Searchable personal food library seeded with 257 food/ingredient entries extracted from the workbook's daily log and Calculations sheet.
- Historical import of 170 dated calorie totals and 25 weigh-ins from the workbook. Imported calorie totals are clearly labelled as workbook summaries because the app does not reconstruct meal-level detail from those totals.
- Optional USDA FoodData Central online search for reference nutrient values per 100 g (requires `USDA_API_KEY`).
- Local browser storage; no account or database required for the starter version.

## Run locally
1. Install Node.js 20.9+.
2. `npm install`
3. Copy `.env.example` to `.env.local` and set `OPENAI_API_KEY`.
4. `npm run dev` and open http://localhost:3000.

Photo recognition uses the OpenAI Responses API with `gpt-4.1-mini` vision. The API key is used only on the server route and must never be exposed in browser code.

## Deploy to Vercel
1. Create a new GitHub repository and upload/push this folder.
2. In Vercel, choose **Add New → Project**, import the repository and deploy.
3. In **Project → Settings → Environment Variables**, add `OPENAI_API_KEY` with your API key (Production, Preview and Development as needed).
4. Optionally add `USDA_API_KEY` (get a free key from https://api.data.gov/signup/) to enable online nutrient search.
5. Redeploy after adding the variables.

The Excel workbook's saved nutrition values are the personal food library. Photo estimates come from the vision model and are not presented as exact database measurements. The optional USDA search is a separate reference lookup; its results may not match Indian preparations or serving sizes.

## Important data notes
- The original workbook's logged calories/protein/price are imported as written; they may describe a particular portion, recipe or restaurant serving rather than 100 g.
- The workbook has historical weekly weigh-ins and daily food blocks; this starter app imports the food entries and uses the workbook's 1,800 kcal / 128 g protein defaults. New weight history is entered in the app.
- Data is stored in this browser's localStorage. Clearing browser data or using another device will not automatically sync it. Add a database/auth layer before using across multiple devices or accounts.
- Add a database and image storage before making the app multi-user. This is a personal single-browser starter.

## Nutrition data references
- USDA FoodData Central API: https://fdc.nal.usda.gov/api-guide/ (API access requires a data.gov key; USDA data are public domain/CC0).
- Indian Food Composition Tables 2017, ICMR–National Institute of Nutrition: https://www.nin.res.in/ebooks/IFCT2017_16122024.pdf. This is an important India-specific composition reference; its data primarily describe raw foods, so it does not directly solve cooked mixed-dish/restaurant portion estimation.
- OpenAI image input guide: https://developers.openai.com/api/docs/guides/images-vision?api-mode=responses.
