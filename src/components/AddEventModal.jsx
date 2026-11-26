import { useEffect, useState } from "react";
import { DESTINATIONS, TIMELINE_ERAS } from "../data/travelData.js";

export default function AddEventModal({ open, defaultEraId, onClose, onAdd }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Văn hoá");
  const [eraId, setEraId] = useState(defaultEraId || "hien-dai");
  const [destinationId, setDestinationId] = useState(DESTINATIONS[0].id);
  const [summary, setSummary] = useState("");

  useEffect(() => {
    setEraId(defaultEraId || "hien-dai");
  }, [defaultEraId]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const linkedDest = DESTINATIONS.find((d) => d.id === destinationId) || DESTINATIONS[0];
    onAdd({
      id: `ev-custom-${Date.now()}`,
      eraId,
      title: title.trim(),
      location: location.trim() || linkedDest.country,
      date: date.trim() || "Sắp diễn ra",
      category,
      lat: linkedDest.lat,
      lon: linkedDest.lon,
      destinationId: linkedDest.id,
      thumbColor: "#253447",
      thumbCode: linkedDest.code.slice(0, 2),
      summary: summary.trim() || `Sự kiện mới tại ${location.trim() || linkedDest.name}.`
    });
    setTitle("");
    setLocation("");
    setDate("");
    setSummary("");
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-event-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal modal--sm wf-modal">
        <button type="button" className="modal__close" aria-label="Đóng" onClick={onClose}>
          &times;
        </button>
        <h2 id="add-event-title" className="auth-title">
          Thêm sự kiện mới
        </h2>
        <p className="auth-subtitle">Gắn thêm sự kiện vào mốc thời gian và định vị trên bản đồ.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="ev-title">Tên sự kiện</label>
            <input
              type="text"
              id="ev-title"
              required
              placeholder="Ví dụ: Lễ hội Pháo hoa Đà Nẵng"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ev-location">Địa điểm</label>
              <input
                type="text"
                id="ev-location"
                required
                placeholder="Đà Nẵng, Việt Nam"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="ev-date">Thời gian</label>
              <input
                type="text"
                id="ev-date"
                placeholder="01–15 Thg 6"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="ev-era">Mốc thời gian</label>
              <select id="ev-era" value={eraId} onChange={(e) => setEraId(e.target.value)}>
                {TIMELINE_ERAS.map((era) => (
                  <option key={era.id} value={era.id}>
                    {era.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="ev-dest">Toạ độ khu vực</label>
              <select
                id="ev-dest"
                value={destinationId}
                onChange={(e) => setDestinationId(e.target.value)}
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="ev-category">Phân loại</label>
            <input
              type="text"
              id="ev-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="ev-summary">Mô tả ngắn</label>
            <input
              type="text"
              id="ev-summary"
              placeholder="Mô tả ngắn gọn về sự kiện..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">
            Lưu sự kiện
          </button>
        </form>
      </div>
    </div>
  );
}
