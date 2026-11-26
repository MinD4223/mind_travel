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
  onStepEvent,
  onCenterActiveEvent,
  onOpenItinerary,
  onOpenAddEvent
}) {
  return (
    <section className="hero hero--globe-only" id="hero">
      <div className="wf-workspace">
        <TimelinePanel activeEraId={activeEraId} onSelectEra={onSelectEra} />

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
          onSelectEvent={onSelectEvent}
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
