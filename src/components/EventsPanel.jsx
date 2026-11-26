import { useState } from "react";

export default function EventsPanel({
  events,
  activeEventId,
  itineraryCount,
  autoRotate,
  onToggleAutoRotate,
  onSelectEvent,
  onOpenItinerary,
  onOpenAddEvent
}) {
  const [showAll, setShowAll] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const visibleEvents = showAll ? events : events.slice(0, 4);

  return (
    <aside className="wf-right-col" aria-label="Bảng điều khiển và sự kiện nổi bật">
      {/* Top Toolbar */}
      <div className="wf-toolbar">
        <button type="button" className="wf-tool-btn" onClick={onOpenItinerary}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z" />
            <path d="M9 3v15" />
            <path d="M15 6v15" />
          </svg>
          <span>Lịch trình{itineraryCount > 0 ? ` (${itineraryCount})` : ""}</span>
        </button>

        <button type="button" className="wf-tool-btn" onClick={onOpenAddEvent}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          <span>Thêm sự kiện</span>
        </button>

        <div className="wf-settings-wrap">
          <button
            type="button"
            className="wf-tool-btn wf-tool-btn--icon"
            title="Tuỳ chỉnh hiển thị"
            aria-label="Tuỳ chỉnh hiển thị"
            aria-expanded={settingsOpen}
            onClick={() => setSettingsOpen((prev) => !prev)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.41 1H21a2 2 0 1 1 0 4h-.09c-.64 0-1.15.4-1.51 1z" />
            </svg>
          </button>

          {settingsOpen && (
            <div className="wf-settings-popover">
              <label className="wf-setting-row">
                <span>Tự xoay địa cầu</span>
                <input
                  type="checkbox"
                  checked={autoRotate}
                  onChange={(e) => onToggleAutoRotate(e.target.checked)}
                />
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Featured Events Panel */}
      <div className="wf-panel wf-events-panel">
        <div className="wf-events-panel__head">
          <div className="wf-events-panel__title">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
            </svg>
            <span>Sự kiện nổi bật</span>
          </div>
          {events.length > 4 && (
            <button
              type="button"
              className="wf-link-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? "Thu gọn" : "Xem tất cả →"}
            </button>
          )}
        </div>

        <div className="wf-events-list">
          {visibleEvents.map((ev) => {
            const isActive = ev.id === activeEventId;
            return (
              <button
                key={ev.id}
                type="button"
                className={`wf-event-row${isActive ? " is-active" : ""}`}
                onClick={() => onSelectEvent(ev)}
              >
                <span
                  className="wf-event-thumb"
                  style={{ backgroundColor: ev.thumbColor || "#1e293b" }}
                  aria-hidden="true"
                >
                  {ev.thumbCode || "EV"}
                </span>
                <span className="wf-event-meta">
                  <span className="wf-event-name">{ev.title}</span>
                  <span className="wf-event-loc">{ev.location}</span>
                  <span className="wf-event-date">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    {ev.date}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
