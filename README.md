# Clinical Vignette Comparator

This Next.js app lets you submit a clinical vignette and compare model explanations from multiple LLM providers via the Vercel AI Gateway.

Quick start

1. Install dependencies:

```bash
cd /Users/mathiasbecerrasanchez/Documents/Academics/CS337
npm install
```

2. Set environment variables (create `.env.local`):

```env
# Vercel AI gateway API key used by the server route. Must be set.
VERCEL_AI_API_KEY=your_vercel_ai_api_key

# (Optional) If you use a different gateway URL, set it here. Defaults to Vercel's public gateway.
VERCEL_AI_GATEWAY_URL=https://api.vercel.ai/v1/generate
```

3. Run in development:

```bash
npm run dev
```

Usage

- Enter a clinical vignette in the text area.
- Select one or more model providers to query.
- Click `Compare` and wait for responses to appear in separate panels.
- Use `Copy` or `Export JSON` to save or copy results.
- Enter a clinical vignette in the text area.
- Select one or more model providers to query.
- Click `Compare` and wait for responses to appear in separate panels.
- Use `Copy`, `Export JSON`, or `Export CSV` to save or copy results.

Notes

- The API calls the Vercel AI Gateway directly using the `VERCEL_AI_API_KEY`. If you prefer using the `@vercel/ai` SDK, you can refactor `pages/api/generate.js`.
- Providers are mapped to model identifiers in `pages/api/generate.js` (`PROVIDER_MODEL_MAP`). Adjust the mapping to match the models exposed by your gateway (for example: `openai/gpt-4o-mini`).
- Providers are mapped to model identifiers in `pages/api/generate.js` (`PROVIDER_MODEL_MAP`). Adjust the mapping to match the models exposed by your gateway (for example: `openai/gpt-4o-mini`).

UI features

- Toggle between grid and side-by-side views using the button in the top-right of the app.
- Inline "How to use" instructions are available in the UI.
