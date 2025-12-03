import { useState } from "react";

const PROVIDERS = [
  { id: "openai", label: "OpenAI / GPT" },
  { id: "anthropic", label: "Anthropic / Claude" },
  { id: "google", label: "Google / Gemini" },
  { id: "microsoft", label: "Microsoft / Copilot" },
  { id: "deepseek", label: "DeepSeek" },
  { id: "xai", label: "xAI / Grok" },
];

export default function Home() {
  const [vignette, setVignette] = useState("");
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'side'
  const [showInstructions, setShowInstructions] = useState(false)

  function toggleProvider(id) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!vignette.trim()) {
      setError("Please enter a clinical vignette.");
      return;
    }
    if (selected.length === 0) {
      setError("Please select at least one model/provider.");
      return;
    }
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vignette, providers: selected }),
      });
      const data = await res.json();
          { id: "openai", label: "OpenAI / GPT" },
          { id: "anthropic", label: "Anthropic / Claude" },
          { id: "google", label: "Google / Gemini" },
          { id: "microsoft", label: "Microsoft / Copilot" },
          { id: "deepseek", label: "DeepSeek" },
          { id: "xai", label: "xAI / Grok" },
      setLoading(false);
    }
  }

  function copyText(text) {
    navigator.clipboard.writeText(text);
  }

  function exportJSON() {
    const payload = { vignette, results };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vignette-results.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportCSV() {
    if (!results || !results.length) return
    const rows = [['Provider', 'Response']]
    for (const r of results) {
      const text = (r.response || '').replace(/"/g, '""')
      rows.push([r.provider, `"${text}"`])
    }
    const csv = rows.map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'vignette-results.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 24 }}>
      <h1>Clinical Vignette Comparator</h1>
      <p>
        Submit a clinical vignette and compare explanations from multiple LLM
        providers.
      </p>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <label style={{ display: "block", marginBottom: 6 }}>
          Clinical vignette
        </label>
        <textarea
          value={vignette}
          onChange={(e) => setVignette(e.target.value)}
          rows={8}
          style={{ width: "100%", padding: 8, fontSize: 14 }}
          placeholder="Enter the clinical vignette here"
        />

        <div style={{ marginTop: 12 }}>
          <label style={{ display: "block", marginBottom: 6 }}>
            Select providers
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {PROVIDERS.map((p) => (
              <label
                key={p.id}
                style={{
                  border: "1px solid #ddd",
                  padding: 8,
                  borderRadius: 6,
                }}
              >
                <input
                  type="checkbox"
                  checked={selected.includes(p.id)}
                  onChange={() => toggleProvider(p.id)}
                  style={{ marginRight: 6 }}
                />
                {p.label}
              </label>
            ))}
          </div>
        </div>

        {error && (
          <div style={{ color: "crimson", marginTop: 12 }}>{error}</div>
        )}

        <div style={{ marginTop: 12 }}>
            <button onClick={exportJSON} disabled={!results.length} style={{ padding: '8px 12px' }}>Export JSON</button>
            <button onClick={exportCSV} disabled={!results.length} style={{ padding: '8px 12px' }}>Export CSV</button>
            <button onClick={() => setViewMode(viewMode === 'grid' ? 'side' : 'grid')} style={{ padding: '8px 12px' }}>{viewMode === 'grid' ? 'Side-by-side' : 'Grid'}</button>
            <button onClick={() => setShowInstructions(s => !s)} style={{ padding: '8px 12px' }}>How to use</button>
            <button onClick={() => { setVignette(''); setSelected([]); setResults([]); setError(null)}} style={{ padding: '8px 12px' }}>Reset</button>
        </div>
      </form>

      {showInstructions && (
        <div style={{ marginBottom: 12, padding: 12, background: 'white', borderRadius: 8 }}>
          <h3>How to use</h3>
          <ol>
            <li>Enter a clear clinical vignette describing history, exam, labs.</li>
            <li>Select one or more providers to compare.</li>
            <li>Click <em>Compare</em>. Results appear per provider.</li>
            <li>Use <em>Side-by-side</em> view to compare horizontally, or export JSON/CSV.</li>
          </ol>
          <p style={{ color: 'var(--muted)' }}>Interpret results as suggestions — validate clinically before acting.</p>
        </div>
      )}

      <div style={{ marginBottom: 12 }}>
        <strong>Actions:</strong>
        <button
          onClick={exportJSON}
          disabled={!results.length}
          style={{ marginLeft: 8, padding: "6px 10px" }}
        >
          Export JSON
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 12,
        }}
      >
        {results.map((r) => (
          <div
            key={r.provider}
            style={{ border: "1px solid #eee", padding: 12, borderRadius: 8 }}
          >
            <div
              style={{
            {viewMode === 'grid' ? (
              <div className="results-grid">
                {results.map(r => (
                  <div key={r.provider} className="panel">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{providerLabel(r.provider)}</strong>
                      <div>
                        <button onClick={() => copyText(r.response || '')} style={{ marginRight: 6 }}>Copy</button>
                      </div>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      {r.error ? (
                        <div style={{ color: 'crimson' }}>Error: {r.error}</div>
                      ) : (
                        <pre>{r.response}</pre>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
                {results.map(r => (
                  <div key={r.provider} className="panel" style={{ minWidth: 420 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong>{providerLabel(r.provider)}</strong>
                      <div>
                        <button onClick={() => copyText(r.response || '')} style={{ marginRight: 6 }}>Copy</button>
                      </div>
                    </div>
                    <div style={{ marginTop: 8 }}>
                      {r.error ? (
                        <div style={{ color: 'crimson' }}>Error: {r.error}</div>
                      ) : (
                        <pre>{r.response}</pre>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
