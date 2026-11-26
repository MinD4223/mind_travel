import { useState } from "react";

export default function Navbar({
  mobileTab = "explore",
  searchResults = [],
  onSelectMobileTab,
  onExplore,
  onSelectSearchEvent,
  onOpenAuth
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredResults = query.trim()
    ? searchResults.filter((ev) => {
        const q = query.trim().toLowerCase();
        return (
          ev.title.toLowerCase().includes(q) ||
          ev.location.toLowerCase().includes(q) ||
          ev.category.toLowerCase().includes(q)
        );
      })
    : [];

  return (
    <header className="navbar" id="navbar">
      <div className="container navbar__inner">
        <a href="#hero" className="brand" aria-label="MinD Travel Trang chủ">
          <span className="brand__icon">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="14" cy="14" r="11.5" stroke="currentColor" strokeWidth="1.6" />
              <ellipse cx="14" cy="14" rx="5.5" ry="11.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M2.8 14H25.2" stroke="currentColor" strokeWidth="1.4" />
              <path
                d="M5.2 8.5C8 9.8 11 10.4 14 10.4C17 10.4 20 9.8 22.8 8.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path
                d="M5.2 19.5C8 18.2 11 17.6 14 17.6C17 17.6 20 18.2 22.8 19.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </span>
          <span className="brand__wordmark">
            <span className="brand__mind">
              Min<span className="brand__d">D</span>
            </span>
            <span className="brand__sep" aria-hidden="true" />
            <span className="brand__travel">Travel</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="nav-links" aria-label="Điều hướng chính">
          <a href="#hero" className="nav-link is-active">
            Khám phá
          </a>
          <button type="button" className="btn-ghost" onClick={onExplore}>
            Sự kiện toàn cầu
          </button>
        </nav>

        {/* Desktop Actions */}
        <div className="nav-actions">
          <button type="button" className="btn-ghost" onClick={() => onOpenAuth("login")}>
            Đăng nhập
          </button>
          <button
            type="button"
            className="btn-primary btn-primary--sm"
            onClick={() => onOpenAuth("register")}
          >
            Bắt đầu
          </button>
        </div>

        {/* Mobile Top Right Icons (Search + Profile) */}
        <div className="mobile-top-actions">
          <button
            type="button"
            className="mobile-icon-btn"
            aria-label="Tìm kiếm sự kiện"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <button
            type="button"
            className="mobile-icon-btn mobile-icon-btn--avatar"
            aria-label="Tài khoản"
            onClick={() => onOpenAuth("login")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Segmented Pill Bar */}
      <div className="mobile-pill-tabs" role="tablist" aria-label="Điều hướng nhanh">
        <button
          type="button"
          className={`mobile-pill-tab${mobileTab === "explore" ? " is-active" : ""}`}
          onClick={() => {
            onSelectMobileTab?.("explore");
          }}
        >
          <span className="mobile-pill-dot" aria-hidden="true" />
          <span>Khám phá</span>
        </button>
        <button
          type="button"
          className={`mobile-pill-tab${mobileTab === "events" ? " is-active" : ""}`}
          onClick={() => {
            onSelectMobileTab?.("events");
            onExplore();
          }}
        >
          <span>Sự kiện toàn cầu</span>
        </button>
        <button
          type="button"
          className="mobile-pill-tab"
          onClick={() => onOpenAuth("login")}
        >
          <span>Đăng nhập</span>
        </button>
      </div>

      {/* Mobile Quick Search Bar */}
      {searchOpen && (
        <div className="mobile-search-bar">
          <input
            type="search"
            autoFocus
            placeholder="Tìm sự kiện hoặc địa điểm..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query.trim() && (
            <div className="mobile-search-results">
              {filteredResults.length > 0 ? (
                filteredResults.slice(0, 5).map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    className="mobile-search-item"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      onSelectSearchEvent?.(ev);
                    }}
                  >
                    <strong>{ev.title}</strong>
                    <span>
                      {ev.location} • {ev.date}
                    </span>
                  </button>
                ))
              ) : (
                <div className="mobile-search-empty">Không tìm thấy sự kiện phù hợp.</div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
