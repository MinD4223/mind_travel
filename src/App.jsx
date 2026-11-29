import { useCallback, useMemo, useRef, useState } from "react";
import { DESTINATIONS, TRAVEL_EVENTS, pickVietnamEvent } from "./data/travelData.js";
import CosmicBackdrop from "./components/CosmicBackdrop.jsx";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import DestinationModal from "./components/DestinationModal.jsx";
import AuthModal from "./components/AuthModal.jsx";
import AddEventModal from "./components/AddEventModal.jsx";
import ItineraryModal from "./components/ItineraryModal.jsx";
import Toast from "./components/Toast.jsx";

export default function App() {
  const [activeEraId, setActiveEraId] = useState("hien-dai");
  const [customEvents, setCustomEvents] = useState([]);
  const [itineraryItems, setItineraryItems] = useState([]);
  const [activeEventId, setActiveEventId] = useState("ev-vietnam-lantern");
  const [autoRotate, setAutoRotate] = useState(true);
  const [focusTarget, setFocusTarget] = useState(null);
  const [modalState, setModalState] = useState({ destination: null, eventInfo: null });
  const [authMode, setAuthMode] = useState(null);
  const [addEventOpen, setAddEventOpen] = useState(false);
  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [mobileNavTab, setMobileNavTab] = useState("home");
  const [mobileHeaderTab, setMobileHeaderTab] = useState("explore");
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);
  const eventIndexRef = useRef(0);

  const allEvents = useMemo(() => [...customEvents, ...TRAVEL_EVENTS], [customEvents]);
  const eraEvents = useMemo(
    () => allEvents.filter((ev) => ev.eraId === activeEraId),
    [allEvents, activeEraId]
  );

  const activeEvent = useMemo(
    () =>
      eraEvents.find((ev) => ev.id === activeEventId) ||
      pickVietnamEvent(eraEvents) ||
      eraEvents[0] ||
      allEvents[0],
    [eraEvents, activeEventId, allEvents]
  );

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 3200);
  }, []);

  const openDestinationById = useCallback((destId, eventInfo = null) => {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (dest) {
      setModalState({ destination: dest, eventInfo });
    }
  }, []);

  const handleSelectEra = useCallback(
    (eraId) => {
      setActiveEraId(eraId);
      const eraList = allEvents.filter((ev) => ev.eraId === eraId);
      const priorityEv = pickVietnamEvent(eraList) || eraList[0];
      if (priorityEv) {
        setActiveEventId(priorityEv.id);
        setFocusTarget({ ...priorityEv, _ts: Date.now() });
      }
    },
    [allEvents]
  );

  const handleSelectEvent = useCallback(
    (ev) => {
      setActiveEraId(ev.eraId || "hien-dai");
      setActiveEventId(ev.id);
      setFocusTarget({ ...ev, _ts: Date.now() });
      openDestinationById(ev.destinationId, ev);
    },
    [openDestinationById]
  );

  const handleFocusEvent = useCallback(
    (ev) => {
      if (ev.id === activeEventId) {
        handleSelectEvent(ev);
        return;
      }
      setActiveEraId(ev.eraId || "hien-dai");
      setActiveEventId(ev.id);
      setFocusTarget({ ...ev, _ts: Date.now() });
    },
    [activeEventId, handleSelectEvent]
  );

  const handleStepEvent = useCallback(
    (delta) => {
      if (eraEvents.length === 0) return;
      const idx = eraEvents.findIndex((e) => e.id === activeEvent?.id);
      const nextIdx = ((idx < 0 ? 0 : idx) + delta + eraEvents.length) % eraEvents.length;
      const nextEv = eraEvents[nextIdx];
      setActiveEventId(nextEv.id);
      setFocusTarget({ ...nextEv, _ts: Date.now() });
    },
    [eraEvents, activeEvent]
  );

  const handleFocusOnGlobe = useCallback(
    (dest) => {
      setFocusTarget({ ...dest, _ts: Date.now() });
      showToast(`Đã định vị ${dest.name} (${dest.coordLabel}).`);
    },
    [showToast]
  );

  const handleExploreNextEvent = useCallback(() => {
    if (eraEvents.length === 0) return;
    const ev = eraEvents[eventIndexRef.current % eraEvents.length];
    eventIndexRef.current += 1;
    setActiveEventId(ev.id);
    setFocusTarget({ ...ev, _ts: Date.now() });
    showToast(`${ev.title} (${ev.location}) • ${ev.date}`);
  }, [eraEvents, showToast]);

  const handleAddEvent = useCallback(
    (newEv) => {
      setCustomEvents((prev) => [newEv, ...prev]);
      setActiveEraId(newEv.eraId);
      setActiveEventId(newEv.id);
      setFocusTarget({ ...newEv, _ts: Date.now() });
      setAddEventOpen(false);
      showToast(`Đã thêm sự kiện "${newEv.title}".`);
    },
    [showToast]
  );

  const handleSaveToItinerary = useCallback(
    (dest, eventInfo) => {
      const entry = eventInfo || {
        id: `dest-${dest.id}`,
        title: dest.name,
        location: dest.country,
        date: dest.duration,
        destinationId: dest.id,
        lat: dest.lat,
        lon: dest.lon,
        summary: dest.tagline
      };
      setItineraryItems((prev) => {
        if (prev.some((item) => item.id === entry.id)) return prev;
        return [entry, ...prev];
      });
      setModalState({ destination: null, eventInfo: null });
      showToast(`Đã thêm "${entry.title}" vào lịch trình.`);
    },
    [showToast]
  );

  return (
    <>
      <CosmicBackdrop />
      <Navbar
        mobileTab={mobileHeaderTab}
        searchResults={allEvents}
        onSelectMobileTab={setMobileHeaderTab}
        onExplore={handleExploreNextEvent}
        onSelectSearchEvent={handleSelectEvent}
        onOpenAuth={setAuthMode}
      />

      <main>
        <HeroSection
          activeEraId={activeEraId}
          events={eraEvents}
          activeEvent={activeEvent}
          activeEventId={activeEventId}
          itineraryCount={itineraryItems.length}
          autoRotate={autoRotate}
          focusTarget={focusTarget}
          onSelectEra={handleSelectEra}
          onToggleAutoRotate={setAutoRotate}
          onSelectHub={(destId) => openDestinationById(destId)}
          onSelectEvent={handleSelectEvent}
          onFocusEvent={handleFocusEvent}
          onStepEvent={handleStepEvent}
          onCenterActiveEvent={() => {
            if (activeEvent) {
              setFocusTarget({ ...activeEvent, _ts: Date.now() });
              showToast(`Đã định vị ${activeEvent.title}`);
            }
          }}
          onOpenItinerary={() => setItineraryOpen(true)}
          onOpenAddEvent={() => setAddEventOpen(true)}
        />
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Điều hướng điện thoại">
        <button
          type="button"
          className={`mobile-nav-tab${mobileNavTab === "home" ? " is-active" : ""}`}
          onClick={() => {
            setMobileNavTab("home");
            setMobileSettingsOpen(false);
            if (activeEvent) setFocusTarget({ ...activeEvent, _ts: Date.now() });
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5L12 3z" />
          </svg>
          <span>Trang chủ</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-tab${mobileNavTab === "explore" ? " is-active" : ""}`}
          onClick={() => {
            setMobileNavTab("explore");
            setMobileSettingsOpen(false);
            handleExploreNextEvent();
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a14.5 14.5 0 0 0 0 18" />
          </svg>
          <span>Khám phá</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-tab${mobileNavTab === "itinerary" ? " is-active" : ""}`}
          onClick={() => {
            setMobileNavTab("itinerary");
            setMobileSettingsOpen(false);
            setItineraryOpen(true);
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span>Lịch trình{itineraryItems.length > 0 ? ` (${itineraryItems.length})` : ""}</span>
        </button>

        <button
          type="button"
          className={`mobile-nav-tab${mobileNavTab === "settings" ? " is-active" : ""}`}
          onClick={() => {
            setMobileNavTab("settings");
            setMobileSettingsOpen((prev) => !prev);
          }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1 1.41 1H21a2 2 0 1 1 0 4h-.09c-.64 0-1.15.4-1.51 1z" />
          </svg>
          <span>Cài đặt</span>
        </button>
      </nav>

      {/* Mobile Settings Sheet */}
      {mobileSettingsOpen && (
        <div
          className="mobile-settings-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileSettingsOpen(false);
          }}
        >
          <div className="mobile-settings-sheet">
            <div className="mobile-settings-sheet__head">
              <strong>Tuỳ chỉnh</strong>
              <button type="button" onClick={() => setMobileSettingsOpen(false)} aria-label="Đóng">
                &times;
              </button>
            </div>
            <label className="wf-setting-row">
              <span>Tự xoay địa cầu</span>
              <input
                type="checkbox"
                checked={autoRotate}
                onChange={(e) => setAutoRotate(e.target.checked)}
              />
            </label>
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setMobileSettingsOpen(false);
                setAddEventOpen(true);
              }}
            >
              + Thêm sự kiện mới
            </button>
          </div>
        </div>
      )}

      <DestinationModal
        destination={modalState.destination}
        eventInfo={modalState.eventInfo}
        onClose={() => setModalState({ destination: null, eventInfo: null })}
        onLocateOnGlobe={(dest) => {
          setModalState({ destination: null, eventInfo: null });
          handleFocusOnGlobe(dest);
        }}
        onBook={handleSaveToItinerary}
      />

      <AddEventModal
        open={addEventOpen}
        defaultEraId={activeEraId}
        onClose={() => setAddEventOpen(false)}
        onAdd={handleAddEvent}
      />

      <ItineraryModal
        open={itineraryOpen}
        items={itineraryItems}
        onClose={() => setItineraryOpen(false)}
        onRemove={(id) => {
          setItineraryItems((prev) => prev.filter((item) => item.id !== id));
          showToast("Đã xoá khỏi lịch trình.");
        }}
        onSelectEvent={handleSelectEvent}
      />

      <AuthModal
        mode={authMode}
        onChangeMode={setAuthMode}
        onClose={() => setAuthMode(null)}
        onSuccess={(isRegister) => {
          setAuthMode(null);
          showToast(
            isRegister
              ? "Tạo tài khoản thành công! Chào mừng bạn đến với MinD Travel."
              : "Đăng nhập thành công!"
          );
        }}
      />

      <Toast message={toastMessage} />
    </>
  );
}
