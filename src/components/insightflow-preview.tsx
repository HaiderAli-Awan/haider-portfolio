const bars = [42, 64, 51, 78, 58, 88, 70, 96, 76, 84, 62, 100];

export function InsightFlowPreview() {
  return (
    <div className="insight-preview" aria-label="Illustrative dashboard interface preview, not a live product screenshot">
      <div className="insight-preview-top">
        <div className="insight-brand"><span>IF</span><strong>InsightFlow</strong></div>
        <span className="preview-pill">DEMO WORKSPACE</span>
      </div>
      <div className="insight-preview-body">
        <aside className="insight-sidebar">
          <span className="sidebar-active">Overview</span><span>Analytics</span><span>Predictions</span><span>Assistant</span><span>Settings</span>
        </aside>
        <div className="insight-main">
          <div className="insight-welcome"><div><span>MONDAY, 09:41 AM</span><strong>Business overview</strong></div><span className="preview-avatar">HA</span></div>
          <div className="insight-kpis">
            <div><span>Total revenue</span><strong>$284.6k</strong><small>+12.8% vs prior period</small></div>
            <div><span>Transactions</span><strong>1,248</strong><small>Across demo dataset</small></div>
            <div><span>Avg. order value</span><strong>$228</strong><small>Illustrative metric</small></div>
          </div>
          <div className="insight-chart-card">
            <div className="insight-chart-head"><strong>Revenue trend</strong><span>12-month view</span></div>
            <div className="insight-bars">{bars.map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}</div>
            <div className="insight-months"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>DEC</span></div>
          </div>
          <div className="insight-assistant"><span className="assistant-spark">✳</span><div><strong>Ask your data</strong><small>“Show me the revenue trend for this quarter”</small></div><span className="assistant-send">↗</span></div>
        </div>
      </div>
      <div className="preview-disclaimer">Illustrative UI concept · replace with a verified in-app screenshot when available</div>
    </div>
  );
}
