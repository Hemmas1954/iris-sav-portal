// ===== PROGRESS TIMELINE COMPONENT =====
import { ETAPES } from "../data/mockData";

export default function ProgressTimeline({ etapeIdx, isRTL, t }) {
  const progressPct = Math.min(etapeIdx / (ETAPES.length - 1), 1) * 80;

  return (
    <div className="card timeline-card">
      <div className="card-section-label">{t.cardProgress}</div>
      <div className="timeline-wrapper">
        {/* Background track */}
        <div className="timeline-track" />
        {/* Filled progress */}
        <div
          className="timeline-progress"
          style={{
            width: `${progressPct}%`,
            left: isRTL ? "auto" : "10%",
            right: isRTL ? "10%" : "auto",
          }}
        />
        {/* Steps */}
        {ETAPES.map((e, i) => {
          const done = i <= etapeIdx;
          const active = i === etapeIdx;
          return (
            <div key={e.key} className="timeline-step">
              <div
                className={`step-circle ${done ? "done" : ""} ${active ? "active" : ""}`}
              >
                {done && <span className="step-check">✓</span>}
              </div>
              <div className={`step-label ${done ? "done" : ""} ${active ? "active" : ""}`}>
                {isRTL ? e.labelAr : e.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
