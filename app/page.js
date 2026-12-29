'use client';

import { useState } from 'react';

export default function HomePage() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('Awaiting an application URL.');
  const [isWorking, setIsWorking] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setIsWorking(true);
    setStatus(`Preparing analysis for ${url.trim()}…`);

    window.setTimeout(() => {
      setIsWorking(false);
      setStatus(`Analysis queued for ${url.trim()}. Connect the analyzer service to begin inspection.`);
    }, 650);
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="brand" aria-label="Scythe home">
          <span>SCYTHE</span>
        </div>
        <div className="topbar-meta">
          <span>APPLICATION SURFACE ANALYZER</span>
        </div>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <img className="hero-logo" src="/logo.png" alt="Scythe logo" width="156" height="156" />
          <div className="intro-content">
            <h1 id="page-title">SCYTHE</h1>
            <p className="intro-copy">
              Every assessment begins with a clear understanding of the target. Enter a URL and let Scythe map its exposed surface, cut through the noise, and set the stage for focused security testing.
            </p>
            <ul className="principles" aria-label="Scythe principles">
              <li><span className="principle-star" aria-hidden="true">★</span>Observe with precision.</li>
              <li><span className="principle-star" aria-hidden="true">★</span>Identify what matters.</li>
              <li><span className="principle-star" aria-hidden="true">★</span>Test with intent.</li>
            </ul>
          </div>
        </section>

        <section className="console" aria-labelledby="console-title">
          <div className="console-header">
            <h2 className="console-title" id="console-title">New analysis</h2>
            <span className="console-index">[ 001 ]</span>
          </div>

          <form className="form-area" onSubmit={handleSubmit}>
            <label htmlFor="application-url">Application URL</label>
            <div className="input-row">
              <input
                id="application-url"
                name="application-url"
                type="url"
                placeholder="https://example.com"
                autoComplete="url"
                inputMode="url"
                required
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                aria-describedby="url-helper"
              />
              <button className="analyze-button" type="submit" disabled={isWorking}>
                {isWorking ? 'Working' : 'Analyze'}
              </button>
            </div>
            <p className="helper" id="url-helper">Use an application you own or are explicitly authorized to test.</p>
          </form>

          <div className="result" aria-live="polite">
            <span className="result-label">Analysis status</span>
            <p className="result-message">{status}</p>
          </div>

          <div className="console-footer">
            <span>Scope: public surface</span>
            <span>Mode: passive</span>
          </div>
        </section>
      </main>

      <footer>
        <span>SCYTHE / 2026</span>
        <span>Understand the application first.</span>
      </footer>
    </div>
  );
}
