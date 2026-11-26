import { useEffect } from "react";
import { formatVnd } from "../utils/travelMath.js";

export default function DestinationModal({
  destination,
  eventInfo,
  onClose,
  onLocateOnGlobe,
  onBook
}) {
  useEffect(() => {
    if (!destination) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  const bannerGradient = `linear-gradient(135deg, ${destination.palette[0]} 0%, ${destination.palette[1]} 65%, rgba(8, 15, 30, 0.95) 100%)`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dest-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal glass-panel">
        <button type="button" className="modal__close" aria-label="Đóng" onClick={onClose}>
          &times;
        </button>
        <div className="modal__hero" style={{ background: bannerGradient }}>
          <span className="badge-mono">
            {eventInfo ? `${eventInfo.date} • ${eventInfo.category}` : destination.coordLabel}
          </span>
          <span className="modal__region">
            {eventInfo ? `• Sự kiện tại ${eventInfo.location}` : `• ${destination.region}`}
          </span>
          <h2 id="modal-dest-title">
            {eventInfo ? `${eventInfo.title} — ${destination.name}` : destination.name}
          </h2>
          <p>{eventInfo ? eventInfo.summary : destination.tagline}</p>
        </div>

        <div className="modal__body">
          <div className="modal__stats">
            <div>
              <span>Thời lượng gợi ý</span>
              <strong>{destination.duration}</strong>
            </div>
            <div>
              <span>Mùa đẹp nhất</span>
              <strong>{destination.season}</strong>
            </div>
            <div>
              <span>Chi phí từ</span>
              <strong className="text-accent">
                {formatVnd(destination.baseFlightVnd + destination.dailyCostVnd * 3)}
              </strong>
            </div>
          </div>

          <h3 className="modal__subheading">Điểm nhấn hành trình</h3>
          <div className="tag-list">
            {destination.highlights.map((h) => (
              <span key={h} className="tag-pill">
                {h}
              </span>
            ))}
          </div>

          <h3 className="modal__subheading">Lịch trình tóm tắt</h3>
          <ul className="itinerary-list">
            {destination.itinerary.map((item) => (
              <li key={item.day}>
                <span className="itinerary-day">{item.day}</span>
                <span>{item.plan}</span>
              </li>
            ))}
          </ul>

          <div className="modal__footer">
            <button type="button" className="btn-outline" onClick={() => onLocateOnGlobe(destination)}>
              Định vị trên địa cầu
            </button>
            <button type="button" className="btn-primary" onClick={() => onBook(destination, eventInfo)}>
              {eventInfo ? "Thêm vào lịch trình" : "Lưu hành trình"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
