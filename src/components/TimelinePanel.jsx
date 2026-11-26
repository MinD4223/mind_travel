import { TIMELINE_ERAS } from "../data/travelData.js";

export default function TimelinePanel({ activeEraId, onSelectEra }) {
  const activeIndex = TIMELINE_ERAS.findIndex((e) => e.id === activeEraId);

  const handleStep = (delta) => {
    const nextIdx = (activeIndex + delta + TIMELINE_ERAS.length) % TIMELINE_ERAS.length;
    onSelectEra(TIMELINE_ERAS[nextIdx].id);
  };

  return (
    <aside className="wf-panel wf-timeline" aria-label="Dòng thời gian">
      <div className="wf-timeline__head">
        <h2 className="wf-panel__title">Dòng thời gian</h2>
        <p className="wf-panel__sub">Chọn mốc thời gian để khám phá</p>
      </div>

      <div className="wf-timeline__track" role="radiogroup" aria-label="Mốc thời gian">
        <span className="wf-timeline__line" aria-hidden="true" />
        {TIMELINE_ERAS.map((era) => {
          const isActive = era.id === activeEraId;
          return (
            <button
              key={era.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`wf-era-item${isActive ? " is-active" : ""}`}
              onClick={() => onSelectEra(era.id)}
            >
              <span className="wf-era-dot" aria-hidden="true" />
              <span className="wf-era-text">
                <span className="wf-era-label">{era.label}</span>
                <span className="wf-era-range">({era.range})</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="wf-timeline__nav">
        <button
          type="button"
          className="wf-step-btn"
          title="Mốc trước"
          aria-label="Mốc trước"
          onClick={() => handleStep(-1)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
        <button
          type="button"
          className="wf-step-btn"
          title="Mốc tiếp theo"
          aria-label="Mốc tiếp theo"
          onClick={() => handleStep(1)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
    </aside>
  );
}
