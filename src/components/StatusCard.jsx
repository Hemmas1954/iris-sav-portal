// ===== STATUS CARD COMPONENT =====
export default function StatusCard({ result, statusColor, t }) {
  return (
    <div className="card status-card">
      <div className="status-card-inner">
        <div className="status-info">
          <div className="card-section-label">{t.cardOrder}</div>
          <div className="status-num">{result.num_demande}</div>
          <div className="status-site">
            <span className="site-icon">📍</span> {result.site}
          </div>
        </div>
        <div
          className="status-badge"
          style={{
            background: statusColor.bg,
            color: statusColor.text,
            border: `1.5px solid ${statusColor.border}`,
          }}
        >
          {result.etat_demande}
        </div>
      </div>
    </div>
  );
}
