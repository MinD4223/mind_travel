import { useRef } from "react";
import { TIMELINE_ERAS } from "../data/travelData.js";

const WHEEL_SLOTS = [
  { offset: -2, topPct: 18 },
  { offset: -1, topPct: 33 },
  { offset: 0, topPct: 50 },
  { offset: 1, topPct: 67 },
  { offset: 2, topPct: 82 }
];

export default function TimelinePanel({ activeEraId, onSelectEra, onStepEra }) {
  const touchStartYRef = useRef(null);

  const total = TIMELINE_ERAS.length;
  const activeIdx = TIMELINE_ERAS.findIndex((era) => era.id === activeEraId);
  const safeIdx = activeIdx < 0 ? 0 : activeIdx;
  const visibleSlots = WHEEL_SLOTS.map((slot) => ({
    ...slot,
    eraIndex: safeIdx + slot.offset
  })).filter(({ eraIndex }) => eraIndex >= 0 && eraIndex < total);

  const firstTopPct = visibleSlots[0]?.topPct ?? 50;
  const lastTopPct = visibleSlots[visibleSlots.length - 1]?.topPct ?? 50;
  const railStyle = {
    top: `${Math.max(5, firstTopPct - 5)}%`,
    bottom: `${Math.max(5, 95 - lastTopPct)}%`
  };
  const railFillStyle = {
    top: `${Math.max(firstTopPct - 4, 39)}%`,
    bottom: `${Math.max(96 - lastTopPct, 39)}%`
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartYRef.current === null || e.changedTouches.length === 0) return;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartYRef.current = null;
    if (Math.abs(dy) < 28) return;

    onStepEra?.(dy < 0 ? 1 : -1);
  };

  return (
    <aside
      className="wf-panel wf-timeline"
      aria-label="Dòng thời gian"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="wf-timeline__head">
        <h2 className="wf-panel__title">Dòng thời gian</h2>
        <p className="wf-panel__sub">Chọn mốc thời gian để khám phá</p>
      </div>

      <div className="wf-timeline__track" role="radiogroup" aria-label="Mốc thời gian">
        <div className="wf-timeline__rail" style={railStyle} aria-hidden="true" />
        <div className="wf-timeline__rail-fill" style={railFillStyle} aria-hidden="true" />

        {visibleSlots.map(({ offset, topPct, eraIndex }) => {
          const era = TIMELINE_ERAS[eraIndex];
          const isActive = offset === 0;
          return (
            <button
              key={era.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              data-dist={Math.abs(offset)}
              className={`wf-era-item${isActive ? " is-active" : ""}`}
              style={{ top: `${topPct}%` }}
              onClick={() => onSelectEra(era.id)}
            >
              <span className="wf-era-dot-wrap" aria-hidden="true">
                <span className="wf-era-dot" />
              </span>
              <span className="wf-era-text">
                <span className="wf-era-label">{era.label}</span>
                <span className="wf-era-range">({era.range})</span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
