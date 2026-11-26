export default function PillarCards() {
  return (
    <div className="container pillars-wrap">
      <div className="pillars-grid">
        <div className="pillar-card">
          <span className="pillar-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 3a14.5 14.5 0 0 0 0 18" />
              <path d="M2 12h20" />
            </svg>
          </span>
          <div>
            <h2 className="pillar-card__title">Trực quan</h2>
            <p className="pillar-card__desc">
              Khám phá địa cầu 3D, đường bay kết nối và toạ độ các điểm đến nổi bật theo thời gian thực.
            </p>
          </div>
        </div>

        <div className="pillar-card">
          <span className="pillar-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 10h18" />
              <path d="M5 10V7l7-4 7 4v3" />
              <path d="M6 10v8" />
              <path d="M10 10v8" />
              <path d="M14 10v8" />
              <path d="M18 10v8" />
              <path d="M3 18h18" />
            </svg>
          </span>
          <div>
            <h2 className="pillar-card__title">Dữ liệu</h2>
            <p className="pillar-card__desc">
              Thông tin mùa đẹp nhất, sự kiện lễ hội, chi phí và lịch trình mẫu tại 195+ quốc gia.
            </p>
          </div>
        </div>

        <div className="pillar-card">
          <span className="pillar-card__icon" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="4" width="16" height="16" rx="3" />
              <path d="M9 9h6" />
              <path d="M9 13h6" />
              <path d="M9 17h4" />
            </svg>
          </span>
          <div>
            <h2 className="pillar-card__title">Kết nối</h2>
            <p className="pillar-card__desc">
              Chạm vào các thẻ sự kiện quanh địa cầu để định vị toạ độ và xem chi tiết hành trình ngay lập tức.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
