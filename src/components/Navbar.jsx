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
          <span className="brand__logo-wrap" aria-hidden="true">
            <img className="brand__logo" src="/logo.png" alt="" />
          </span>
          <span className="brand__wordmark">
            <span className="brand__mind">
              Min<span className="brand__d">D</span>
            </span>
            <span className="brand__sep" aria-hidden="true" />
            <span className="brand__travel">Travel</span>
          </span>
        </a>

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
