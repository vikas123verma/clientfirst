import { useState, useEffect } from 'react'

interface ApiResponse {
  message?: string;
  statusText?: string;
  error?: string;
}

function App() {
  const [backendStatus, setBackendStatus] = useState<'loading' | 'online' | 'offline'>('loading');
  const [apiData, setApiData] = useState<ApiResponse | null>(null);
  const [latency, setLatency] = useState<number | null>(null);
  const [pinging, setPinging] = useState(false);

  const checkBackend = async () => {
    const startTime = performance.now();
    try {
      const res = await fetch('/api');
      if (res.ok) {
        const text = await res.text();
        setApiData({ message: text });
        setBackendStatus('online');
        setLatency(Math.round(performance.now() - startTime));
      } else {
        setApiData({ error: `HTTP ${res.status}: ${res.statusText}` });
        setBackendStatus('offline');
        setLatency(null);
      }
    } catch (err: any) {
      setApiData({ error: err.message || 'Failed to fetch API' });
      setBackendStatus('offline');
      setLatency(null);
    }
  };

  useEffect(() => {
    checkBackend();
  }, []);

  const handlePing = async () => {
    setPinging(true);
    await checkBackend();
    setTimeout(() => setPinging(false), 500);
  };

  return (
    <div className="container">
      <header>
        <div className="badge">
          <span>✨ Monorepo Activated</span>
        </div>
        <h1 className="title">Client-First Workspace</h1>
        <p className="subtitle">
          Your project has been successfully converted into a high-performance monorepo with 
          independent client and server configurations.
        </p>
      </header>

      {/* Backend Status Panel */}
      <div className="glass-panel status-card">
        <div className="status-left">
          <div className={`status-indicator ${backendStatus}`} />
          <div>
            <div className="status-text">
              {backendStatus === 'loading' && 'Checking Server Connection...'}
              {backendStatus === 'online' && 'Express Server Online'}
              {backendStatus === 'offline' && 'Express Server Offline'}
            </div>
            {latency !== null && (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                Latency: <span style={{ color: 'var(--accent-cyan)' }}>{latency}ms</span>
              </div>
            )}
          </div>
        </div>
        <div className="status-details">
          <button 
            className="btn btn-secondary" 
            onClick={handlePing}
            disabled={pinging}
          >
            {pinging ? 'Pinging...' : 'Ping API'}
          </button>
        </div>
      </div>

      {apiData && (
        <div style={{ marginBottom: '2.5rem', animation: 'fadeInUp 0.5s ease-out' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Latest API Response
          </h4>
          <div className="api-response-box">
            {apiData.message && <span style={{ color: '#10b981' }}>{`GET /api => "${apiData.message}"`}</span>}
            {apiData.error && <span style={{ color: '#ef4444' }}>{`Error => ${apiData.error}`}</span>}
          </div>
        </div>
      )}

      {/* Workspace Packages */}
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', fontWeight: 700 }}>Monorepo Structure</h2>
      <div className="grid">
        {/* Client Package */}
        <div className="glass-panel card card-client">
          <div className="card-icon">💻</div>
          <h3>Client Package</h3>
          <div className="folder-path">./client</div>
          <p>
            Vite-powered React application with TypeScript. Ready for building stunning interfaces 
            with hot-reloading (HMR) and optimized build bundles.
          </p>
          <div className="btn-actions">
            <a 
              href="https://vite.dev" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary"
            >
              Vite Docs
            </a>
            <a 
              href="https://react.dev" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary"
            >
              React Docs
            </a>
          </div>
        </div>

        {/* Server Package */}
        <div className="glass-panel card card-server">
          <div className="card-icon">⚡</div>
          <h3>Server Package</h3>
          <div className="folder-path">./server</div>
          <p>
            Express REST API with TypeScript, nodemon file-watching, and auto-build setups. 
            Perfect for writing clean, modular controller actions and database integrations.
          </p>
          <div className="btn-actions">
            <a 
              href="https://expressjs.com" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary"
            >
              Express Docs
            </a>
          </div>
        </div>
      </div>

      <footer>
        <p>
          Designed & built for <a href="https://github.com/vikas123verma/clientfirst" target="_blank" rel="noreferrer">clientfirst</a> workspace.
        </p>
      </footer>
    </div>
  )
}

export default App
