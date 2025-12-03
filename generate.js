// We'll call the Vercel AI Gateway directly via fetch. This avoids requiring
// the @vercel/ai SDK in environments where it's not available.

// Map provider ids to example model identifiers recognized by your AI gateway.
// Adjust these keys to match the gateway/model names your Vercel AI gateway supports.
const PROVIDER_MODEL_MAP = {
  openai: 'openai/gpt-4o-mini',
  anthropic: 'anthropic/claude-2',
  google: 'google/gemini-pro',
  microsoft: 'microsoft/copilot',
  deepseek: 'deepseek/default',
  xai: 'xai/grok'
}

const VERCEL_AI_URL = process.env.VERCEL_AI_GATEWAY_URL || 'https://api.vercel.ai/v1/generate'
const VERCEL_AI_API_KEY = process.env.VERCEL_AI_API_KEY

async function callModel(providerId, prompt) {
  const model = PROVIDER_MODEL_MAP[providerId] || providerId
  if (!VERCEL_AI_API_KEY) return { response: '', error: 'Server misconfiguration: VERCEL_AI_API_KEY not set' }

  try {
    const resp = await fetch(VERCEL_AI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${VERCEL_AI_API_KEY}`
      },
      body: JSON.stringify({ model, input: prompt })
    })

    if (!resp.ok) {
      const text = await resp.text()
      return { response: '', error: `Gateway error: ${resp.status} ${text}` }
    }

    const json = await resp.json()

    // Try common locations for text depending on gateway/model
    const text = json?.output?.[0]?.content || json?.text || json?.output || JSON.stringify(json)
    return { response: String(text) }
  } catch (err) {
    console.error('Model call error', providerId, err)
    return { response: '', error: err.message || String(err) }
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { vignette, providers } = req.body || {}
  if (!vignette || !vignette.trim()) return res.status(400).json({ error: 'Vignette is required' })
  if (!providers || !Array.isArray(providers) || providers.length === 0) return res.status(400).json({ error: 'At least one provider is required' })

  const basePrompt = `You are a clinical reasoning assistant. Read the following clinical vignette and provide an interpretation including: 1) Most likely diagnoses (ranked), 2) Key supporting findings, 3) Suggested next diagnostic steps, 4) Immediate management if relevant, and 5) One-sentence summary. Answer concisely and clearly. Vignette:\n\n${vignette}`

  try {
    const promises = providers.map(pid => callModel(pid, basePrompt).then(r => ({ provider: pid, ...r })))
    const results = await Promise.all(promises)
    return res.status(200).json({ results })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: err.message || 'Internal server error' })
  }
}
    );
    const results = await Promise.all(promises);
    return res.status(200).json({ results });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: err.message || "Internal server error" });
  }
}
