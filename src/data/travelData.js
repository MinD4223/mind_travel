// Simplified world landmass polygons [lon, lat] for realistic 3D spherical projection
export const WORLD_CONTINENTS = [
  // North America
  [
    [-168, 66], [-162, 70], [-140, 70], [-125, 71], [-110, 74], [-95, 74],
    [-82, 68], [-78, 62], [-64, 60], [-56, 52], [-60, 46], [-70, 42],
    [-76, 35], [-81, 25], [-83, 30], [-90, 29], [-97, 26], [-96, 19],
    [-87, 21], [-83, 10], [-78, 8], [-85, 11], [-92, 15], [-105, 20],
    [-112, 28], [-117, 32], [-124, 41], [-124, 49], [-135, 58], [-152, 60],
    [-163, 55], [-168, 66]
  ],
  // Greenland
  [
    [-54, 60], [-42, 60], [-22, 70], [-18, 81], [-45, 83], [-68, 77], [-54, 60]
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -15],
    [-40, -22], [-48, -28], [-54, -34], [-63, -41], [-67, -50], [-69, -55],
    [-74, -52], [-73, -42], [-71, -30], [-70, -18], [-77, -12], [-81, -5],
    [-78, 2], [-78, 9]
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [25, 32], [33, 31],
    [43, 12], [51, 12], [41, -2], [40, -14], [35, -24], [28, -33],
    [18, -35], [14, -22], [12, -10], [9, 4], [2, 6], [-8, 5], [-17, 15]
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -15], [49, -12], [44, -17], [44, -25]
  ],
  // Eurasia (Europe + Mainland Asia + Indochina + India + Arabia)
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54],
    [9, 58], [5, 61], [15, 69], [28, 71], [42, 68], [58, 70],
    [72, 73], [104, 77], [135, 72], [170, 68], [178, 66], [163, 60],
    [156, 51], [142, 54], [140, 46], [131, 43], [129, 35], [126, 37],
    [122, 39], [118, 39], [122, 31], [119, 25], [114, 22], [108, 21],
    [109, 13], [105, 9], [100, 13], [103, 2], [100, 5], [98, 15],
    [91, 22], [85, 19], [80, 12], [77, 8], [72, 20], [67, 25],
    [57, 25], [56, 22], [53, 16], [44, 13], [35, 29], [36, 36],
    [27, 37], [26, 41], [23, 37], [18, 40], [15, 38], [12, 44],
    [7, 44], [3, 42], [-5, 36], [-9, 37]
  ],
  // Great Britain & Ireland
  [
    [-6, 50], [1, 51], [1, 55], [-3, 58], [-6, 57], [-5, 52], [-6, 50]
  ],
  // Japan
  [
    [130, 31], [135, 34], [140, 36], [141, 41], [145, 44], [141, 45],
    [139, 39], [136, 36], [131, 34], [130, 31]
  ],
  // Sumatra & Java
  [
    [95, 5], [105, -6], [114, -8], [114, -7], [104, -2], [98, 3], [95, 5]
  ],
  // Borneo
  [
    [109, 1], [117, 6], [118, 1], [115, -3], [110, -2], [109, 1]
  ],
  // Philippines
  [
    [120, 18], [122, 16], [126, 8], [122, 6], [120, 14], [120, 18]
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [140, -38], [131, -32], [115, -34], [114, -22]
  ],
  // New Zealand
  [
    [167, -46], [174, -41], [178, -37], [173, -35], [171, -42], [167, -46]
  ]
];

export const ORIGINS = {
  hanoi: { id: "hanoi", name: "Hà Nội", code: "HAN", lat: 21.028, lon: 105.854 },
  hcm: { id: "hcm", name: "TP. Hồ Chí Minh", code: "SGN", lat: 10.823, lon: 106.629 },
  danang: { id: "danang", name: "Đà Nẵng", code: "DAD", lat: 16.054, lon: 108.202 }
};

export const DESTINATIONS = [
  {
    id: "vietnam-hanoi",
    name: "Hà Nội & Hạ Long",
    country: "Việt Nam",
    code: "HAN",
    region: "Việt Nam",
    lat: 21.028,
    lon: 105.854,
    coordLabel: "21.028° N, 105.854° E",
    rating: "4.9",
    duration: "4 ngày 3 đêm",
    dailyCostVnd: 2400000,
    baseFlightVnd: 1800000,
    season: "Tháng 9 – Tháng 11 & Tháng 3 – 4",
    tagline: "Phố cổ nghìn năm văn hiến giao thoa cùng kỳ quan vịnh di sản.",
    palette: ["#064e3b", "#0f766e", "#22d3ee"],
    scene: "karst",
    highlights: ["Vịnh Hạ Long", "Phố cổ Hà Nội", "Hồ Hoàn Kiếm", "Ẩm thực Phở & Bún chả"],
    itinerary: [
      { day: "Ngày 1", plan: "Đón khách tại Hà Nội, dạo Hồ Hoàn Kiếm và thưởng thức ẩm thực phố cổ." },
      { day: "Ngày 2", plan: "Di chuyển đến Hạ Long, nhận phòng du thuyền ngắm hoàng hôn trên vịnh." },
      { day: "Ngày 3", plan: "Chèo kayak hang Luồn, tham quan đảo Titop và về lại đất liền." },
      { day: "Ngày 4", plan: "Tham quan Văn Miếu, cà phê trứng và tiễn sân bay." }
    ]
  },
  {
    id: "vietnam-phuquoc",
    name: "Đảo Ngọc Phú Quốc",
    country: "Việt Nam",
    code: "PQC",
    region: "Việt Nam",
    lat: 10.289,
    lon: 103.984,
    coordLabel: "10.289° N, 103.984° E",
    rating: "4.8",
    duration: "4 ngày 3 đêm",
    dailyCostVnd: 3100000,
    baseFlightVnd: 2600000,
    season: "Tháng 11 – Tháng 4 (mùa khô biển êm)",
    tagline: "Hoàng hôn rực rỡ bên bờ Tây cùng cáp treo vượt biển dài nhất thế giới.",
    palette: ["#0c4a6e", "#0284c7", "#38bdf8"],
    scene: "island",
    highlights: ["Cáp treo Hòn Thơm", "Lặn ngắm san hô", "Chợ đêm Dương Đông", "Thị trấn Hoàng Hôn"],
    itinerary: [
      { day: "Ngày 1", plan: "Check-in resort ven biển, ngắm hoàng hôn tại Sunset Town." },
      { day: "Ngày 2", plan: "Tour 4 đảo Nam Phú Quốc, lặn ngắm san hô và đi cáp treo Hòn Thơm." },
      { day: "Ngày 3", plan: "Khám phá Bắc Đảo, Rạch Vẹm sao biển và nghỉ dưỡng spa." },
      { day: "Ngày 4", plan: "Mua đặc sản hồ tiêu, nước mắm truyền thống và bay về." }
    ]
  },
  {
    id: "japan-tokyo",
    name: "Tokyo & Núi Phú Sĩ",
    country: "Nhật Bản",
    code: "NRT",
    region: "Châu Á",
    lat: 35.676,
    lon: 139.65,
    coordLabel: "35.676° N, 139.650° E",
    rating: "4.9",
    duration: "5 ngày 4 đêm",
    dailyCostVnd: 5800000,
    baseFlightVnd: 11500000,
    season: "Tháng 3 – 4 (hoa anh đào) & Tháng 10 – 11 (lá đỏ)",
    tagline: "Nhịp sống tương lai giữa ánh đèn Shibuya và vẻ tĩnh lặng dưới chân Phú Sĩ.",
    palette: ["#1e1b4b", "#312e81", "#38bdf8"],
    scene: "fuji",
    highlights: ["Ngã tư Shibuya", "Chùa Asakusa", "Hồ Kawaguchiko", "Tàu cao tốc Shinkansen"],
    itinerary: [
      { day: "Ngày 1", plan: "Đáp sân bay Narita, nhận phòng tại Shinjuku và dạo phố đêm Kabukicho." },
      { day: "Ngày 2", plan: "Viếng chùa Senso-ji Asakusa, ngắm Tokyo Skytree và dạo Ginza." },
      { day: "Ngày 3", plan: "Di chuyển tới hồ Kawaguchiko, săn ảnh núi Phú Sĩ và tắm suối nước nóng Onsen." },
      { day: "Ngày 4", plan: "Khám phá Shibuya Sky, Harajuku và thưởng thức Omakase." },
      { day: "Ngày 5", plan: "Mua sắm tại Akihabara trước giờ ra sân bay." }
    ]
  },
  {
    id: "korea-seoul",
    name: "Seoul & Đảo Nami",
    country: "Hàn Quốc",
    code: "ICN",
    region: "Châu Á",
    lat: 37.566,
    lon: 126.978,
    coordLabel: "37.566° N, 126.978° E",
    rating: "4.8",
    duration: "5 ngày 4 đêm",
    dailyCostVnd: 4600000,
    baseFlightVnd: 8200000,
    season: "Tháng 4 – 5 & Tháng 9 – 11",
    tagline: "Sự hoà quyện giữa cung điện cổ kính Bukchon và trung tâm văn hoá K-pop sôi động.",
    palette: ["#172554", "#1d4ed8", "#22d3ee"],
    scene: "city",
    highlights: ["Cung Gyeongbokgung", "Làng cổ Bukchon", "Tháp Namsan", "Phố Myeongdong"],
    itinerary: [
      { day: "Ngày 1", plan: "Bay tới Incheon, dạo sông Hàn và ăn tối BBQ Hàn Quốc tại Hongdae." },
      { day: "Ngày 2", plan: "Mặc Hanbok thăm cung Gyeongbokgung và làng cổ Bukchon Hanok." },
      { day: "Ngày 3", plan: "Tham quan đảo Nami và khu vườn Morning Calm." },
      { day: "Ngày 4", plan: "Mua sắm tại Myeongdong, ngắm toàn cảnh thành phố trên tháp Namsan." },
      { day: "Ngày 5", plan: "Thư viện Starfield COEX và làm thủ tục về nước." }
    ]
  },
  {
    id: "singapore",
    name: "Singapore Marina Bay",
    country: "Singapore",
    code: "SIN",
    region: "Châu Á",
    lat: 1.352,
    lon: 103.819,
    coordLabel: "1.352° N, 103.819° E",
    rating: "4.9",
    duration: "4 ngày 3 đêm",
    dailyCostVnd: 4900000,
    baseFlightVnd: 4200000,
    season: "Quanh năm (đẹp nhất tháng 2 – tháng 8)",
    tagline: "Đô thị xanh hiện đại với khu vườn ánh sáng và trung tâm kết nối hàng đầu Đông Nam Á.",
    palette: ["#0f172a", "#0369a1", "#22d3ee"],
    scene: "city",
    highlights: ["Gardens by the Bay", "Jewel Changi", "Sentosa", "Marina Bay Sands"],
    itinerary: [
      { day: "Ngày 1", plan: "Check-in thác nước Jewel Changi, dạo bến Clarke Quay buổi tối." },
      { day: "Ngày 2", plan: "Tham quan Cloud Forest, Supertree Grove và xem nhạc nước Spectra." },
      { day: "Ngày 3", plan: "Vui chơi cả ngày tại đảo Sentosa và thuỷ cung S.E.A Aquarium." },
      { day: "Ngày 4", plan: "Dạo phố Orchard Road, thưởng thức cơm gà Hải Nam và ra sân bay." }
    ]
  },
  {
    id: "france-paris",
    name: "Paris & Sông Seine",
    country: "Pháp",
    code: "CDG",
    region: "Châu Âu",
    lat: 48.856,
    lon: 2.352,
    coordLabel: "48.856° N, 2.352° E",
    rating: "4.9",
    duration: "6 ngày 5 đêm",
    dailyCostVnd: 7400000,
    baseFlightVnd: 22000000,
    season: "Tháng 4 – 6 & Tháng 9 – 10",
    tagline: "Kinh đô ánh sáng với bảo tàng Louvre, tháp Eiffel và những góc phố nghệ thuật.",
    palette: ["#1e1b4b", "#4338ca", "#38bdf8"],
    scene: "tower",
    highlights: ["Tháp Eiffel", "Bảo tàng Louvre", "Đồi Montmartre", "Du thuyền sông Seine"],
    itinerary: [
      { day: "Ngày 1", plan: "Đáp sân bay Charles de Gaulle, dạo đại lộ Champs-Élysées." },
      { day: "Ngày 2", plan: "Tham quan bảo tàng Louvre và vườn Tuileries." },
      { day: "Ngày 3", plan: "Lên tháp Eiffel và đi du thuyền ngắm hoàng hôn trên sông Seine." },
      { day: "Ngày 4", plan: "Khám phá cung điện Versailles và đồi nghệ sĩ Montmartre." },
      { day: "Ngày 5", plan: "Thưởng thức bánh ngọt Pháp, mua sắm tại Galeries Lafayette." },
      { day: "Ngày 6", plan: "Tự do cà phê sáng kiểu Paris và ra sân bay." }
    ]
  },
  {
    id: "switzerland-alps",
    name: "Zurich & Dãy Alps",
    country: "Thuỵ Sĩ",
    code: "ZRH",
    region: "Châu Âu",
    lat: 46.818,
    lon: 8.227,
    coordLabel: "46.818° N, 8.227° E",
    rating: "5.0",
    duration: "6 ngày 5 đêm",
    dailyCostVnd: 8600000,
    baseFlightVnd: 24500000,
    season: "Tháng 6 – 9 (mùa hè xanh) & Tháng 12 – 2 (tuyết trắng)",
    tagline: "Chuyến tàu ngắm cảnh xuyên qua những thung lũng băng tuyết và hồ ngọc bích.",
    palette: ["#082f49", "#0f766e", "#67e8f9"],
    scene: "alps",
    highlights: ["Đỉnh Jungfraujoch", "Làng Grindelwald", "Tàu Glacier Express", "Hồ Lucerne"],
    itinerary: [
      { day: "Ngày 1", plan: "Đến Zurich, dạo phố cổ bên sông Limmat và hồ Zurich." },
      { day: "Ngày 2", plan: "Di chuyển tới Lucerne, tham quan cầu gỗ Chapel và lên đỉnh Pilatus." },
      { day: "Ngày 3", plan: "Đến Interlaken và thung lũng thác nước Lauterbrunnen." },
      { day: "Ngày 4", plan: "Đi tàu răng cưa lên nóc nhà châu Âu Jungfraujoch." },
      { day: "Ngày 5", plan: "Nghỉ tại làng cổ tích Grindelwald, trải nghiệm cáp treo First Cliff Walk." },
      { day: "Ngày 6", plan: "Quay về Zurich, mua đồng hồ & sô-cô-la Thuỵ Sĩ." }
    ]
  },
  {
    id: "usa-newyork",
    name: "New York Skyline",
    country: "Hoa Kỳ",
    code: "JFK",
    region: "Châu Mỹ",
    lat: 40.712,
    lon: -74.006,
    coordLabel: "40.712° N, 74.006° W",
    rating: "4.8",
    duration: "6 ngày 5 đêm",
    dailyCostVnd: 7900000,
    baseFlightVnd: 26000000,
    season: "Tháng 5 – 6 & Tháng 9 – 10",
    tagline: "Thành phố không ngủ với những toà tháp chọc trời, Broadway và công viên Central Park.",
    palette: ["#090d1f", "#1e3a8a", "#22d3ee"],
    scene: "city",
    highlights: ["Times Square", "Central Park", "Tượng Nữ thần Tự do", "Cầu Brooklyn"],
    itinerary: [
      { day: "Ngày 1", plan: "Đến JFK, nhận phòng khu Midtown Manhattan và dạo Times Square." },
      { day: "Ngày 2", plan: "Đi phà ngắm Tượng Nữ thần Tự do và khám phá khu tài chính Wall Street." },
      { day: "Ngày 3", plan: "Đạp xe tại Central Park, tham quan bảo tàng MET và đài quan sát Summit One." },
      { day: "Ngày 4", plan: "Đi bộ qua cầu Brooklyn, chụp ảnh khu DUMBO và thưởng thức nhạc kịch Broadway." },
      { day: "Ngày 5", plan: "Khám phá SoHo, Chelsea Market và đường đi bộ trên cao High Line." },
      { day: "Ngày 6", plan: "Mua sắm tự do và di chuyển ra sân bay." }
    ]
  },
  {
    id: "australia-sydney",
    name: "Sydney Harbour",
    country: "Úc",
    code: "SYD",
    region: "Châu Đại Dương",
    lat: -33.868,
    lon: 151.209,
    coordLabel: "-33.868° S, 151.209° E",
    rating: "4.9",
    duration: "5 ngày 4 đêm",
    dailyCostVnd: 6200000,
    baseFlightVnd: 16500000,
    season: "Tháng 9 – 11 & Tháng 3 – 5",
    tagline: "Nhà hát Con Sò biểu tượng bên cảng biển xanh thẳm và cung đường ven biển Bondi.",
    palette: ["#082f49", "#0284c7", "#34d399"],
    scene: "harbour",
    highlights: ["Sydney Opera House", "Cầu cảng Sydney", "Bãi biển Bondi", "Vườn quốc gia Blue Mountains"],
    itinerary: [
      { day: "Ngày 1", plan: "Đáp sân bay Sydney, dạo khu phố cổ The Rocks và ngắm cảng Darling Harbour." },
      { day: "Ngày 2", plan: "Tham quan Nhà hát Con Sò, Vườn bách thảo và du thuyền trên vịnh Sydney." },
      { day: "Ngày 3", plan: "Khám phá dãy núi xanh Blue Mountains và cụm đá Three Sisters." },
      { day: "Ngày 4", plan: "Đi bộ cung đường ven biển Bondi – Coogee tuyệt đẹp." },
      { day: "Ngày 5", plan: "Ghé chợ cá Sydney Fish Market trước giờ bay về." }
    ]
  }
];

export const GLOBE_HUBS = [
  ...DESTINATIONS.map((d) => ({
    id: d.id,
    name: d.country.toUpperCase(),
    city: d.name,
    region: d.region,
    lat: d.lat,
    lon: d.lon,
    coordLabel: d.coordLabel,
    duration: d.duration
  })),
  {
    id: "dubai-hub",
    name: "DUBAI",
    city: "Trung tâm trung chuyển Dubai",
    region: "Trung Đông",
    lat: 25.204,
    lon: 55.27,
    coordLabel: "25.204° N, 55.270° E",
    duration: "Điểm trung chuyển quốc tế",
    isTransitOnly: true
  },
  {
    id: "capetown-hub",
    name: "CAPE TOWN",
    city: "Mũi Hảo Vọng",
    region: "Châu Phi",
    lat: -33.924,
    lon: 18.424,
    coordLabel: "33.924° S, 18.424° E",
    duration: "Hub Nam Phi",
    isTransitOnly: true
  }
];

export const TIMELINE_ERAS = [
  { id: "tuong-lai", label: "Tương lai", range: "Từ 2030+" },
  { id: "ky-nguyen-so", label: "Kỷ nguyên số", range: "2000 – nay" },
  { id: "hien-dai", label: "Hiện đại", range: "1945 – 2000" },
  { id: "the-ky-20", label: "Đầu thế kỷ XX", range: "1914 – 1945" },
  { id: "cong-nghiep", label: "Công nghiệp", range: "1789 – 1914" },
  { id: "khai-sang", label: "Khai sáng", range: "1650 – 1789" },
  { id: "phuc-hung", label: "Phục hưng", range: "1453 – 1650" },
  { id: "trung-co", label: "Trung cổ", range: "476 – 1453" },
  { id: "co-dai", label: "Cổ đại", range: "3000 TCN – 476" },
  { id: "tien-su", label: "Thời tiền sử", range: "Trước 3000 TCN" }
];

export const TRAVEL_EVENTS = [
  // Hiện đại (1945 - nay)
  {
    id: "ev-vietnam-lantern",
    eraId: "hien-dai",
    title: "Lễ hội Hoa Đăng",
    location: "Việt Nam",
    date: "14–16 Thg 12",
    category: "Văn hoá",
    lat: 21.028,
    lon: 105.854,
    destinationId: "vietnam-hanoi",
    thumbColor: "#1e3a5f",
    thumbCode: "VN",
    summary: "Thắp sáng hàng nghìn đèn hoa đăng truyền thống kết hợp trình diễn nghệ thuật dân gian."
  },
  {
    id: "ev-japan-sakura",
    eraId: "hien-dai",
    title: "Mùa Hoa Anh Đào",
    location: "Tokyo, Nhật Bản",
    date: "25 Thg 3 – 10 Thg 4",
    category: "Sự kiện",
    lat: 35.676,
    lon: 139.65,
    destinationId: "japan-tokyo",
    thumbColor: "#3b2f4a",
    thumbCode: "JP",
    summary: "Ngắm hoa anh đào nở rộ dọc công viên Ueno, sông Meguro và lễ hội Hanami đêm."
  },
  {
    id: "ev-singapore-ilight",
    eraId: "hien-dai",
    title: "i Light Marina Bay",
    location: "Singapore",
    date: "01–24 Thg 6",
    category: "Lễ hội",
    lat: 1.352,
    lon: 103.819,
    destinationId: "singapore",
    thumbColor: "#1b3b4b",
    thumbCode: "SG",
    summary: "Triển lãm nghệ thuật ánh sáng bền vững quanh vịnh Marina Bay."
  },
  {
    id: "ev-paris-lumiere",
    eraId: "hien-dai",
    title: "Đêm Nghệ Thuật Paris",
    location: "Paris, Pháp",
    date: "05–08 Thg 12",
    category: "Lễ hội",
    lat: 48.856,
    lon: 2.352,
    destinationId: "france-paris",
    thumbColor: "#2c314d",
    thumbCode: "FR",
    summary: "Không gian trình chiếu kiến trúc quanh tháp Eiffel và bảo tàng Louvre."
  },
  {
    id: "ev-ny-countdown",
    eraId: "hien-dai",
    title: "Times Square Fest",
    location: "New York, Mỹ",
    date: "28 Thg 12 – 01 Thg 1",
    category: "Âm nhạc",
    lat: 40.712,
    lon: -74.006,
    destinationId: "usa-newyork",
    thumbColor: "#253447",
    thumbCode: "US",
    summary: "Đại nhạc hội cuối năm và tuần lễ trình diễn Broadway."
  },
  {
    id: "ev-sydney-vivid",
    eraId: "hien-dai",
    title: "Vivid Sydney",
    location: "Sydney, Úc",
    date: "22 Thg 5 – 14 Thg 6",
    category: "Ánh sáng",
    lat: -33.868,
    lon: 151.209,
    destinationId: "australia-sydney",
    thumbColor: "#1c3b47",
    thumbCode: "AU",
    summary: "Thắp sáng Nhà hát Con Sò và cầu cảng Sydney với nghệ thuật ánh sáng."
  },

  // Trung cổ (476 - 1453)
  {
    id: "ev-thang-long",
    eraId: "trung-co",
    title: "Hoàng thành Thăng Long",
    location: "Hà Nội, Việt Nam",
    date: "Thế kỷ XI",
    category: "Di sản",
    lat: 21.035,
    lon: 105.84,
    destinationId: "vietnam-hanoi",
    thumbColor: "#333d29",
    thumbCode: "TL",
    summary: "Kinh đô lịch sử thời Lý – Trần với các dấu tích kiến trúc cung đình cổ."
  },
  {
    id: "ev-silk-road",
    eraId: "trung-co",
    title: "Con đường Tơ lụa",
    location: "Samarkand, Trung Á",
    date: "Thế kỷ VIII – XIV",
    category: "Giao thương",
    lat: 39.654,
    lon: 66.959,
    destinationId: "japan-tokyo",
    thumbColor: "#3d3124",
    thumbCode: "SR",
    summary: "Tuyến giao thương nối liền Á – Âu với quảng trường Registan nổi tiếng."
  },
  {
    id: "ev-mont-saint-michel",
    eraId: "trung-co",
    title: "Tu viện Mont-Saint-Michel",
    location: "Normandy, Pháp",
    date: "Thế kỷ VIII",
    category: "Kiến trúc",
    lat: 48.636,
    lon: -1.511,
    destinationId: "france-paris",
    thumbColor: "#2c3545",
    thumbCode: "MS",
    summary: "Pháo đài và tu viện đá thời trung cổ nổi giữa vùng thủy triều."
  },
  {
    id: "ev-zurich-oldtown",
    eraId: "trung-co",
    title: "Phố cổ Zurich & Lucerne",
    location: "Thuỵ Sĩ",
    date: "Thế kỷ XIV",
    category: "Di sản",
    lat: 47.05,
    lon: 8.309,
    destinationId: "switzerland-alps",
    thumbColor: "#253b3b",
    thumbCode: "CH",
    summary: "Cầu gỗ Chapel lịch sử và các khu phố cổ giao thương qua dãy Alps."
  },

  // Cổ đại (3000 TCN - 476)
  {
    id: "ev-co-loa",
    eraId: "co-dai",
    title: "Thành Cổ Loa",
    location: "Hà Nội, Việt Nam",
    date: "Thế kỷ III TCN",
    category: "Di sản",
    lat: 21.113,
    lon: 105.873,
    destinationId: "vietnam-hanoi",
    thumbColor: "#2d3b2f",
    thumbCode: "VN",
    summary: "Kinh đô nước Âu Lạc thời An Dương Vương với kiến trúc thành luỹ xoắn ốc độc đáo."
  },
  {
    id: "ev-giza",
    eraId: "co-dai",
    title: "Kim tự tháp Giza",
    location: "Cairo, Ai Cập",
    date: "~2560 TCN",
    category: "Kỳ quan",
    lat: 29.979,
    lon: 31.134,
    destinationId: "france-paris",
    thumbColor: "#423624",
    thumbCode: "EG",
    summary: "Kỳ quan cổ đại duy nhất còn tồn tại nguyên vẹn bên bờ sông Nile."
  },
  {
    id: "ev-colosseum",
    eraId: "co-dai",
    title: "Đấu trường La Mã",
    location: "Rome, Ý",
    date: "80 SCN",
    category: "Di sản",
    lat: 41.89,
    lon: 12.492,
    destinationId: "switzerland-alps",
    thumbColor: "#3d2d29",
    thumbCode: "IT",
    summary: "Công trình kiến trúc đá vôi biểu tượng của Đế chế La Mã cổ đại."
  },
  {
    id: "ev-great-wall",
    eraId: "co-dai",
    title: "Vạn Lý Trường Thành",
    location: "Bắc Kinh, Trung Quốc",
    date: "Thế kỷ III TCN",
    category: "Kỳ quan",
    lat: 40.431,
    lon: 116.57,
    destinationId: "korea-seoul",
    thumbColor: "#2f3833",
    thumbCode: "CN",
    summary: "Hệ thống phòng thủ dài hàng nghìn km vắt qua các dãy núi phía Bắc."
  },
  {
    id: "ev-acropolis",
    eraId: "co-dai",
    title: "Đền Parthenon Athens",
    location: "Athens, Hy Lạp",
    date: "438 TCN",
    category: "Kiến trúc",
    lat: 37.971,
    lon: 23.726,
    destinationId: "france-paris",
    thumbColor: "#2d3540",
    thumbCode: "GR",
    summary: "Quần thể đền thờ cổ đại trên đỉnh đồi Acropolis nhìn xuống Athens."
  },

  // Thời tiền sử (Trước 3000 TCN)
  {
    id: "ev-trang-an",
    eraId: "tien-su",
    title: "Quần thể Hang động Tràng An",
    location: "Ninh Bình, Việt Nam",
    date: "~30.000 năm trước",
    category: "Khảo cổ",
    lat: 20.25,
    lon: 105.9,
    destinationId: "vietnam-hanoi",
    thumbColor: "#243b32",
    thumbCode: "VN",
    summary: "Dấu tích cư trú người tiền sử giữa hệ thống núi đá vôi ngập nước."
  },
  {
    id: "ev-stonehenge",
    eraId: "tien-su",
    title: "Vòng đá Stonehenge",
    location: "Wiltshire, Anh",
    date: "~3000 TCN",
    category: "Tiền sử",
    lat: 51.178,
    lon: -1.826,
    destinationId: "france-paris",
    thumbColor: "#2e343d",
    thumbCode: "UK",
    summary: "Công trình cự thạch thời kỳ đồ đá mới thẳng hàng với điểm chí mặt trời."
  },
  {
    id: "ev-lascaux",
    eraId: "tien-su",
    title: "Hang động Lascaux",
    location: "Dordogne, Pháp",
    date: "~17.000 TCN",
    category: "Nghệ thuật cổ",
    lat: 45.054,
    lon: 1.168,
    destinationId: "france-paris",
    thumbColor: "#382f29",
    thumbCode: "FR",
    summary: "Hệ thống tranh vẽ hang động thời đồ đá cũ được bảo tồn nổi tiếng thế giới."
  },
  {
    id: "ev-uluru",
    eraId: "tien-su",
    title: "Khối đá thiêng Uluru",
    location: "Trung tâm Úc",
    date: "Hơn 30.000 năm",
    category: "Thiên nhiên",
    lat: -25.344,
    lon: 131.036,
    destinationId: "australia-sydney",
    thumbColor: "#472c24",
    thumbCode: "AU",
    summary: "Địa danh văn hoá bản địa lâu đời nhất tại lục địa Úc."
  },

  // Phục hưng (1453 - 1650)
  {
    id: "ev-florence-duomo",
    eraId: "phuc-hung",
    title: "Thánh đường Florence",
    location: "Florence, Ý",
    date: "1461",
    category: "Nghệ thuật",
    lat: 43.773,
    lon: 11.256,
    destinationId: "france-paris",
    thumbColor: "#3c2f2d",
    thumbCode: "IT",
    summary: "Cái nôi kiến trúc và hội hoạ Phục hưng châu Âu với mái vòm Brunelleschi."
  },
  {
    id: "ev-hoi-an-port",
    eraId: "phuc-hung",
    title: "Thương cảng Hội An",
    location: "Quảng Nam, Việt Nam",
    date: "Thế kỷ XVI",
    category: "Giao thương",
    lat: 15.88,
    lon: 108.338,
    destinationId: "vietnam-phuquoc",
    thumbColor: "#3d3423",
    thumbCode: "VN",
    summary: "Đô thị thương cảng sầm uất giao thoa văn hoá Việt – Nhật – Hoa."
  },
  {
    id: "ev-kyoto-castle",
    eraId: "phuc-hung",
    title: "Lâu đài Nijo Kyoto",
    location: "Kyoto, Nhật Bản",
    date: "1603",
    category: "Kiến trúc",
    lat: 35.014,
    lon: 135.748,
    destinationId: "japan-tokyo",
    thumbColor: "#2d3544",
    thumbCode: "JP",
    summary: "Quần thể cung thành thời Edo nổi tiếng với sàn gỗ chim sơn ca."
  },

  // Khai sáng (1650 - 1789)
  {
    id: "ev-phu-xuan",
    eraId: "khai-sang",
    title: "Đô thị cổ Phú Xuân",
    location: "Huế, Việt Nam",
    date: "Thế kỷ XVII – XVIII",
    category: "Di sản",
    lat: 16.469,
    lon: 107.578,
    destinationId: "vietnam-phuquoc",
    thumbColor: "#353124",
    thumbCode: "VN",
    summary: "Thủ phủ Đàng Trong bên dòng sông Hương trước khi trở thành Kinh đô Huế."
  },
  {
    id: "ev-versailles",
    eraId: "khai-sang",
    title: "Cung điện Versailles",
    location: "Versailles, Pháp",
    date: "1682",
    category: "Hoàng gia",
    lat: 48.804,
    lon: 2.12,
    destinationId: "france-paris",
    thumbColor: "#3b3526",
    thumbCode: "FR",
    summary: "Biểu tượng kiến trúc Baroque và Phòng Gương lộng lẫy của châu Âu."
  },
  {
    id: "ev-gyeongbokgung",
    eraId: "khai-sang",
    title: "Cố cung Gyeongbokgung",
    location: "Seoul, Hàn Quốc",
    date: "Thế kỷ XVIII",
    category: "Di sản",
    lat: 37.579,
    lon: 126.977,
    destinationId: "korea-seoul",
    thumbColor: "#283645",
    thumbCode: "KR",
    summary: "Trung tâm triều chính Joseon mang đậm triết lý thiên nhiên Đông Á."
  },
  {
    id: "ev-geneva-watch",
    eraId: "khai-sang",
    title: "Thung lũng Đồng hồ Geneva",
    location: "Geneva, Thuỵ Sĩ",
    date: "1755",
    category: "Chế tác",
    lat: 46.204,
    lon: 6.143,
    destinationId: "switzerland-alps",
    thumbColor: "#1f3742",
    thumbCode: "CH",
    summary: "Khởi nguồn nghệ thuật chế tác đồng hồ cơ khí tinh xảo bên hồ Geneva."
  },

  // Công nghiệp (1789 - 1914)
  {
    id: "ev-long-bien",
    eraId: "cong-nghiep",
    title: "Cầu Long Biên",
    location: "Hà Nội, Việt Nam",
    date: "1902",
    category: "Kỹ thuật",
    lat: 21.043,
    lon: 105.859,
    destinationId: "vietnam-hanoi",
    thumbColor: "#2e353d",
    thumbCode: "VN",
    summary: "Cây cầu thép lịch sử bắc qua sông Hồng mang dấu ấn kiến trúc công nghiệp đầu thế kỷ."
  },
  {
    id: "ev-eiffel-expo",
    eraId: "cong-nghiep",
    title: "Khánh thành Tháp Eiffel",
    location: "Paris, Pháp",
    date: "1889",
    category: "Kỹ thuật",
    lat: 48.858,
    lon: 2.294,
    destinationId: "france-paris",
    thumbColor: "#273347",
    thumbCode: "FR",
    summary: "Kỳ quan kết cấu thép tại Triển lãm Thế giới mở ra kỷ nguyên công nghiệp."
  },
  {
    id: "ev-jungfrau-rail",
    eraId: "cong-nghiep",
    title: "Đường sắt Đỉnh Jungfrau",
    location: "Alps, Thuỵ Sĩ",
    date: "1912",
    category: "Hành trình",
    lat: 46.547,
    lon: 7.985,
    destinationId: "switzerland-alps",
    thumbColor: "#1e3a4c",
    thumbCode: "CH",
    summary: "Tuyến đường sắt xuyên núi tuyết cao nhất châu Âu chạm nóc Alps."
  },
  {
    id: "ev-grand-central",
    eraId: "cong-nghiep",
    title: "Nhà ga Grand Central",
    location: "New York, Mỹ",
    date: "1913",
    category: "Đô thị",
    lat: 40.752,
    lon: -73.977,
    destinationId: "usa-newyork",
    thumbColor: "#2f3342",
    thumbCode: "US",
    summary: "Đầu mối đường sắt biểu tượng cho thời kỳ bùng nổ hạ tầng Manhattan."
  },

  // Đầu thế kỷ XX (1914 - 1945)
  {
    id: "ev-empire-state",
    eraId: "the-ky-20",
    title: "Toà nhà Empire State",
    location: "New York, Mỹ",
    date: "1931",
    category: "Kiến trúc",
    lat: 40.748,
    lon: -73.985,
    destinationId: "usa-newyork",
    thumbColor: "#28354a",
    thumbCode: "US",
    summary: "Tòa chọc trời Art Deco giữ kỷ lục cao nhất thế giới suốt 40 năm."
  },
  {
    id: "ev-sydney-harbour",
    eraId: "the-ky-20",
    title: "Cầu cảng Sydney",
    location: "Sydney, Úc",
    date: "1932",
    category: "Kỳ quan",
    lat: -33.852,
    lon: 151.21,
    destinationId: "australia-sydney",
    thumbColor: "#1d3845",
    thumbCode: "AU",
    summary: "Cây cầu vòm thép vĩ đại kết nối hai bờ vịnh Sydney."
  },
  {
    id: "ev-dalat-station",
    eraId: "the-ky-20",
    title: "Ga xe lửa Đà Lạt",
    location: "Lâm Đồng, Việt Nam",
    date: "1938",
    category: "Di sản",
    lat: 11.942,
    lon: 108.454,
    destinationId: "vietnam-hanoi",
    thumbColor: "#33392e",
    thumbCode: "VN",
    summary: "Nhà ga cổ mang phong cách Art Deco với tuyến đường sắt răng cưa độc đáo."
  },

  // Kỷ nguyên số (2000 - nay)
  {
    id: "ev-gardens-bay",
    eraId: "ky-nguyen-so",
    title: "Siêu cây Gardens by the Bay",
    location: "Singapore",
    date: "2012 – nay",
    category: "Sinh thái số",
    lat: 1.281,
    lon: 103.863,
    destinationId: "singapore",
    thumbColor: "#143d3c",
    thumbCode: "SG",
    summary: "Khu vườn tương lai kết hợp năng lượng mặt trời và trình diễn ánh sáng."
  },
  {
    id: "ev-teamlab-tokyo",
    eraId: "ky-nguyen-so",
    title: "Bảo tàng Số teamLab",
    location: "Tokyo, Nhật Bản",
    date: "2018 – nay",
    category: "Nghệ thuật số",
    lat: 35.649,
    lon: 139.789,
    destinationId: "japan-tokyo",
    thumbColor: "#2d2547",
    thumbCode: "JP",
    summary: "Không gian nghệ thuật tương tác đa giác quan không ranh giới."
  },
  {
    id: "ev-phuquoc-kiss",
    eraId: "ky-nguyen-so",
    title: "Cầu Hôn & Show Ánh sáng",
    location: "Phú Quốc, Việt Nam",
    date: "2024 – nay",
    category: "Trải nghiệm",
    lat: 10.029,
    lon: 104.006,
    destinationId: "vietnam-phuquoc",
    thumbColor: "#1b364d",
    thumbCode: "PQ",
    summary: "Tổ hợp trình diễn đa phương tiện trên biển phía Nam đảo ngọc."
  },

  // Tương lai (Từ 2030+)
  {
    id: "ev-can-gio-future",
    eraId: "tuong-lai",
    title: "Đô thị Biển Cần Giờ",
    location: "TP. Hồ Chí Minh, Việt Nam",
    date: "Dự kiến 2035",
    category: "Tương lai",
    lat: 10.411,
    lon: 106.954,
    destinationId: "vietnam-phuquoc",
    thumbColor: "#143847",
    thumbCode: "VN",
    summary: "Đô thị sinh thái lấn biển thông minh cửa ngõ phía Nam kết nối hàng hải quốc tế."
  },
  {
    id: "ev-seoul-skyport",
    eraId: "tuong-lai",
    title: "Đô thị Bay thông minh Seoul",
    location: "Seoul, Hàn Quốc",
    date: "Dự kiến 2032",
    category: "Tương lai",
    lat: 37.566,
    lon: 126.978,
    destinationId: "korea-seoul",
    thumbColor: "#1c2d4f",
    thumbCode: "KR",
    summary: "Mạng lưới giao thông hàng không đô thị tự hành kết nối sân bay Incheon."
  },
  {
    id: "ev-singapore-floating",
    eraId: "tuong-lai",
    title: "Quần đảo Xanh nổi Marina",
    location: "Singapore",
    date: "Dự kiến 2035",
    category: "Sinh thái",
    lat: 1.27,
    lon: 103.85,
    destinationId: "singapore",
    thumbColor: "#123b44",
    thumbCode: "SG",
    summary: "Mô hình đô thị nổi trung hoà carbon thích ứng mực nước biển dâng."
  },
  {
    id: "ev-alps-hyperloop",
    eraId: "tuong-lai",
    title: "Tuyến Cao tốc Xuyên Alps",
    location: "Zurich – Milan",
    date: "Dự kiến 2040",
    category: "Công nghệ",
    lat: 46.818,
    lon: 8.227,
    destinationId: "switzerland-alps",
    thumbColor: "#1a334d",
    thumbCode: "CH",
    summary: "Hành lang tàu đệm từ siêu tốc kết nối trung tâm châu Âu chỉ trong 25 phút."
  }
];

export const FLIGHT_ARCS = [
  ["vietnam-hanoi", "japan-tokyo"],
  ["vietnam-hanoi", "korea-seoul"],
  ["vietnam-hanoi", "singapore"],
  ["vietnam-hanoi", "dubai-hub"],
  ["dubai-hub", "france-paris"],
  ["dubai-hub", "switzerland-alps"],
  ["dubai-hub", "capetown-hub"],
  ["france-paris", "usa-newyork"],
  ["singapore", "australia-sydney"],
  ["japan-tokyo", "usa-newyork"]
];

export function isVietnamEvent(ev) {
  if (!ev) return false;
  return (
    ev.destinationId?.startsWith("vietnam-") ||
    ev.location?.toLowerCase().includes("việt nam")
  );
}

export function pickVietnamEvent(events = []) {
  return events.find(isVietnamEvent) || null;
}

