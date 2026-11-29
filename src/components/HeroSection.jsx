import { useEffect, useRef } from "react";
import { TIMELINE_ERAS } from "../data/travelData.js";
import GlobeStage from "./GlobeStage.jsx";
import TimelinePanel from "./TimelinePanel.jsx";
import EventsPanel from "./EventsPanel.jsx";

export default function HeroSection({
  activeEraId,
  events,
  activeEvent,
  activeEventId,
  itineraryCount,
  autoRotate,
  focusTarget,
  onSelectEra,
  onToggleAutoRotate,
  onSelectHub,
  onSelectEvent,
  onFocusEvent,
  onStepEvent,
  onCenterActiveEvent,
  onOpenItinerary,
  onOpenAddEvent
}) {
  const heroRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const lastWheelSwitchRef = useRef(0);

  const stepEra = (step) => {
    const currentIdx = TIMELINE_ERAS.findIndex((era) => era.id === activeEraId);
    const safeIdx = currentIdx < 0 ? 0 : currentIdx;
    const nextIdx = Math.min(TIMELINE_ERAS.length - 1, Math.max(0, safeIdx + step));
    if (nextIdx !== safeIdx) {
      onSelectEra(TIMELINE_ERAS[nextIdx].id);
      return true;
    }
    return false;
  };

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const handleWheel = (e) => {
      if (document.querySelector(".modal-backdrop, .mobile-settings-backdrop")) return;
      const target = e.target instanceof Element ? e.target : null;
      if (!target || target.closest(".wf-events-list")) return;

      const isDesktopLocked = window.innerWidth > 1120;
      const onTimeline = Boolean(target.closest(".wf-timeline"));
      if (!isDesktopLocked && !onTimeline) return;

      const rawDy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
      if (Math.abs(rawDy) < 1) return;

      e.preventDefault();

      const now = Date.now();
      if (now - lastWheelSwitchRef.current < 280) {
        wheelAccumRef.current = 0;
        return;
      }

      if (
        wheelAccumRef.current !== 0 &&
        Math.sign(rawDy) !== Math.sign(wheelAccumRef.current)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += rawDy;
      if (Math.abs(wheelAccumRef.current) < 36) return;

      const step = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;

      if (stepEra(step)) {
        lastWheelSwitchRef.current = now;
      }
    };

    heroEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      heroEl.removeEventListener("wheel", handleWheel);
    };
  }, [activeEraId, onSelectEra]);

  return (
    <section className="hero hero--globe-only" id="hero" ref={heroRef}>
      <div className="wf-workspace">
        <TimelinePanel activeEraId={activeEraId} onSelectEra={onSelectEra} onStepEra={stepEra} />

        <div className="wf-center-col">
          {/* Mobile Locate Crosshair Button */}
          <button
            type="button"
            className="mobile-locate-btn"
            aria-label="Định vị sự kiện hiện tại"
            onClick={onCenterActiveEvent}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="12" cy="12" r="7" />
              <circle cx="12" cy="12" r="2" />
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </svg>
          </button>

          <GlobeStage
            events={events}
            activeEventId={activeEventId}
            autoRotate={autoRotate}
            focusTarget={focusTarget}
            onSelectHub={onSelectHub}
            onSelectEvent={onSelectEvent}
          />

          {/* Mobile Compact Event Chip under Globe */}
          {activeEvent && (
            <button
              type="button"
              className="mobile-globe-chip"
              onClick={() => onSelectEvent(activeEvent)}
            >
              <span
                className="wf-mini-thumb"
                style={{ backgroundColor: activeEvent.thumbColor || "#1e293b" }}
                aria-hidden="true"
              >
                {activeEvent.thumbCode || "EV"}
              </span>
              <span className="mobile-globe-chip__text">
                <strong>{activeEvent.title}</strong>
                <span>
                  {activeEvent.location} • {activeEvent.date}
                </span>
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          )}
        </div>

        <EventsPanel
          events={events}
          activeEventId={activeEventId}
          itineraryCount={itineraryCount}
          autoRotate={autoRotate}
          onToggleAutoRotate={onToggleAutoRotate}
          onSelectEvent={onFocusEvent || onSelectEvent}
          onOpenItinerary={onOpenItinerary}
          onOpenAddEvent={onOpenAddEvent}
        />
      </div>

      {/* Mobile Bottom Featured Event Card */}
      {activeEvent && (
        <div className="mobile-featured-sheet" aria-label="Sự kiện nổi bật">
          <div className="mobile-sheet-handle" aria-hidden="true" />
          <div className="mobile-sheet-top">
            <div
              className="mobile-sheet-thumb"
              style={{ backgroundColor: activeEvent.thumbColor || "#1e293b" }}
              aria-hidden="true"
            >
              <span>{activeEvent.thumbCode || "EV"}</span>
              <small>{activeEvent.category}</small>
            </div>
            <div className="mobile-sheet-info">
              <div className="mobile-sheet-badge">
                <span className="mobile-pill-dot" aria-hidden="true" />
                <span>Sự kiện nổi bật</span>
              </div>
              <h3 className="mobile-sheet-title">{activeEvent.title}</h3>
              <div className="mobile-sheet-meta">
                <span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {activeEvent.location}
                </span>
                <span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  {activeEvent.date}
                </span>
              </div>
            </div>
          </div>

          <p className="mobile-sheet-desc">{activeEvent.summary}</p>

          <div className="mobile-sheet-actions">
            <button
              type="button"
              className="mobile-sheet-cta"
              onClick={() => onSelectEvent(activeEvent)}
            >
              <span>Xem chi tiết</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <div className="mobile-sheet-pager">
              <button
                type="button"
                className="wf-step-btn"
                aria-label="Sự kiện trước"
                onClick={() => onStepEvent(-1)}
              >
                &lsaquo;
              </button>
              <button
                type="button"
                className="wf-step-btn"
                aria-label="Sự kiện tiếp theo"
                onClick={() => onStepEvent(1)}
              >
                &rsaquo;
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
