"use client";

const layers = [
  { title: "Experience layer", items: ["Marketing & auth", "Dashboard workspace", "Analytics · Forecasts · Assistant", "Settings"] },
  { title: "Next.js application", items: ["App Router pages", "Protected dashboard middleware", "14 API route handlers"] },
  { title: "Domain services", items: ["JWT session & password auth", "KPI / analytics queries", "Forecast & insight services", "Pattern-matched assistant"] },
  { title: "Persistence", items: ["SQLite · better-sqlite3", "Users · transactions · insights", "Predictions · conversations · messages · API keys"] },
];

export function InsightFlowArchitecture() {
  return (
    <div className="architecture" role="img" aria-label="InsightFlow architecture: browser experience connects to Next.js App Router and API routes, which call authentication, analytics, forecasting, and assistant services backed by SQLite.">
      <div className="architecture-flow">
        {layers.map((layer, index) => (
          <div className="architecture-step" key={layer.title}>
            <div className="architecture-layer">
              <div className="architecture-layer-head"><span>0{index + 1}</span><strong>{layer.title}</strong></div>
              <div className="architecture-nodes">{layer.items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            {index < layers.length - 1 && <div className="architecture-connector" aria-hidden="true"><span /></div>}
          </div>
        ))}
      </div>
      <p className="architecture-caption">Documented application structure · simplified for portfolio presentation</p>
    </div>
  );
}
