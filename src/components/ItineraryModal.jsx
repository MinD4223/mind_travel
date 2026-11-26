import { useEffect } from "react";

export default function ItineraryModal({ open, items, onClose, onRemove, onSelectEvent }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="itinerary-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal modal--sm wf-modal">
        <button type="button" className="modal__close" aria-label="Đóng" onClick={onClose}>
          &times;
        </button>
        <h2 id="itinerary-modal-title" className="auth-title">
          Lịch trình của bạn
        </h2>
        <p className="auth-subtitle">Danh sách các sự kiện và điểm đến bạn đã lưu lại.</p>

        {items.length === 0 ? (
          <p className="wf-empty-note">
            Chưa có sự kiện nào trong lịch trình. Hãy chọn một sự kiện trên bản đồ hoặc danh sách bên phải để thêm vào.
          </p>
        ) : (
          <div className="wf-itinerary-items">
            {items.map((item) => (
              <div key={item.id} className="wf-itinerary-item">
                <button
                  type="button"
                  className="wf-itinerary-item__info"
                  onClick={() => {
                    onClose();
                    onSelectEvent(item);
                  }}
                >
                  <strong>{item.title}</strong>
                  <span>
                    {item.location} • {item.date}
                  </span>
                </button>
                <button
                  type="button"
                  className="wf-remove-btn"
                  aria-label="Xoá khỏi lịch trình"
                  onClick={() => onRemove(item.id)}
                >
                  Xoá
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
