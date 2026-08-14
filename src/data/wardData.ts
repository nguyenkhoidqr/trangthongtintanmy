import { NewsArticle, StatisticalMetric, OrgSection, AdministrativeProcedure, DtiCategory } from '../types';

export const WARD_INFO = {
  name: "PHƯỜNG TÂN MỸ",
  fullName: "ỦY BAN NHÂN DÂN PHƯỜNG TÂN MỸ",
  city: "THÀNH PHỐ HỒ CHÍ MINH",
  district: "P.TÂN MỸ (Sáp nhập từ Tân Phú & Phú Mỹ)",
  address: "Số 7 đường Tân Phú, phường Tân Mỹ, TPHCM (Trụ sở UBND Phường)",
  adminCenterAddress: "Số 4 Đường số 4, Phường Tân Mỹ, TP.HCM (Trung tâm Phục vụ Hành chính công)",
  policeAddress: "Số 39A Đường số 8, Phường Tân Mỹ, TP.HCM (Trụ sở Công an Phường)",
  phone: "(028) 3785 0949",
  email: "tanmy.q7@tphcm.gov.vn",
  workingHours: "Thứ 2 - Thứ 6: 07:30 - 11:30 & 13:00 - 17:00 | Thứ 7: 07:30 - 11:30 (Bộ phận Một cửa)",
  postalCode: "72911",
  area: "6,45 km²",
  population: "68.124 người",
  density: "10.562 người/km²",
  slogan: "Thông tin - Đổi mới - Phát triển vì nhân dân phục vụ",
  facebookUrl: "https://www.facebook.com/p/Trung-t%C3%A2m-Cung-%E1%BB%A9ng-d%E1%BB%8Bch-v%E1%BB%A5-c%C3%B4ng-ph%C6%B0%E1%BB%9Dng-T%C3%A2n-M%E1%BB%B9-61588420693661/",
  oneStopHotline: "028.3785.0949",
  emergencyContacts: [
    { name: "Công an Phường Tân Mỹ (39A Đường số 8)", phone: "028.3873.0011" },
    { name: "Y tế Phường Tân Mỹ", phone: "028.3873.0022" },
    { name: "Đội PCCC & CNCH khu vực", phone: "114" },
    { name: "Cấp cứu Y tế", phone: "115" },
  ]
};

export const STATISTICAL_METRICS: StatisticalMetric[] = [
  { title: "Diện tích tự nhiên", value: "6,45 km²", colorBorderClass: "border-blue-700", note: "Địa giới hành chính P.Tân Mỹ" },
  { title: "Dân số toàn phường", value: "68.124 người", colorBorderClass: "border-red-700", note: "Quy mô dân số chính thức" },
  { title: "Mật độ dân số", value: "10.562 người/km²", colorBorderClass: "border-yellow-500", note: "Đô thị hóa cao, hạ tầng đồng bộ" },
  { title: "Địa bàn Khu phố", value: "22 Khu phố", colorBorderClass: "border-green-600", note: "100% chi bộ & ban điều hành kiện toàn" }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: "news-1",
    title: "Chính thức thành lập Phường Tân Mỹ trên cơ sở sáp nhập Phường Tân Phú và một phần Phường Phú Mỹ",
    category: "Thời sự - Hành chính",
    date: "16/06/2025",
    summary: "Theo Nghị quyết của Ủy ban Thường vụ Quốc hội, Phường Tân Mỹ chính thức được thành lập từ việc sáp nhập toàn bộ Phường Tân Phú và một phần Phường Phú Mỹ, tạo quy mô đô thị 6,45 km² với 68.124 dân trên 22 khu phố, mật độ 10.562 người/km².",
    content: "Việc thành lập Phường Tân Mỹ nằm trong lộ trình sắp xếp các đơn vị hành chính cấp xã của TP. Hồ Chí Minh giai đoạn 2023 - 2025 nhằm tinh gọn bộ máy, nâng cao hiệu lực hiệu quả quản lý nhà nước và đầu tư phát triển hạ tầng đô thị hiện đại tại khu vực phía Nam thành phố. P.Tân Mỹ sở hữu các trung tâm y tế, giáo dục hàng đầu như Bệnh viện FV, Bệnh viện Tim Tâm Đức, Bệnh viện Đa khoa và khu đô thị Phú Mỹ Hưng.",
    author: "Báo Lao Động",
    sourceName: "Báo Lao Động",
    sourceUrl: "https://laodong.vn/xa-hoi/tp-hcm-sap-nhap-phuong-quan-7-thanh-4-phuong-moi-1352410.ld",
    imageUrl: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: "news-2",
    title: "Mở rộng các tuyến hẻm và chống ngập triều cường trục đường Huỳnh Tấn Phát - Nguyễn Thị Thập tại P.Tân Mỹ",
    category: "Hạ tầng - Đô thị",
    date: "12/05/2025",
    summary: "TP.HCM tập trung nâng cấp hệ thống thoát nước D400-D1000 chống ngập triều cường và vận động nhân dân hiến đất mở rộng các hẻm dân cư trên địa bàn Phường Tân Mỹ và Phú Thuận.",
    content: "Dự án nâng cấp, cải tạo đường Huỳnh Tấn Phát cùng hệ thống thoát nước đã mang lại hiệu quả rõ rệt, giải quyết tình trạng ngập do triều cường kéo dài nhiều năm qua. UBND Phường Tân Mỹ tiếp tục vận động nhân dân hiến đất mở rộng hẻm lên 4m - 6m, phục vụ nhu cầu đi lại và đảm bảo an toàn PCCC cho các khu dân cư.",
    author: "Báo Thanh Niên",
    sourceName: "Báo Thanh Niên",
    sourceUrl: "https://thanhnien.vn/tp-hcm-mo-rong-hem-chong-ngap-duong-huynh-tan-phat-quan-7-185240510102030.htm",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&w=800&q=80",
    isFeatured: false
  },
  {
    id: "news-3",
    title: "Sáp nhập 10 phường thành 4 phường mới: Tinh gọn bộ máy, phục vụ người dân tốt hơn tại P.Tân Mỹ",
    category: "Cải cách hành chính",
    date: "18/06/2025",
    summary: "Việc sắp xếp các đơn vị hành chính gồm thành lập các phường Tân Thuận, Tân Hưng, Tân Mỹ và Phú Thuận giúp tối ưu hóa nguồn lực, đẩy mạnh số hóa thủ tục hành chính phục vụ người dân tại P.Tân Mỹ.",
    content: "Với mô hình quản lý hành chính tinh gọn, Trung tâm Phục vụ Hành chính công tại Phường Tân Mỹ (số 4 Đường số 4) và Trụ sở UBND Phường số 7 đường Tân Phú được trang bị hệ thống lấy số tự động, tiếp nhận hồ sơ dịch vụ công trực tuyến 24/7 và ứng dụng AI hỗ trợ giải đáp thắc mắc cho công dân.",
    author: "Báo Tuổi Trẻ",
    sourceName: "Báo Tuổi Trẻ",
    sourceUrl: "https://tuoitre.vn/tp-hcm-sap-nhap-phuong-tai-quan-7-20250616182045.htm",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    isFeatured: false
  },
  {
    id: "news-4",
    title: "Đẩy mạnh Chuyển đổi số và Dịch vụ công trực tuyến toàn trình tại Phường Tân Mỹ (P.Tân Mỹ)",
    category: "Chuyển đổi số (DTI)",
    date: "22/07/2025",
    summary: "Phường Tân Mỹ đẩy mạnh xếp hạng chỉ số Chuyển đổi số (DTI) nhờ triển khai hiệu quả Mô hình Dịch vụ công không giấy tờ, thanh toán trực tuyến và số hóa hồ sơ hộ tịch.",
    content: "Ban Chỉ đạo Chuyển đổi số Phường Tân Mỹ triển khai 100% dịch vụ công đủ điều kiện lên trực tuyến toàn trình, phối hợp cùng Công an Phường hướng dẫn 100% hộ gia đình kích hoạt VNeID Mức 2 và Sổ sức khỏe điện tử.",
    author: "Báo Sài Gòn Giải Phóng",
    sourceName: "Báo SGGP",
    sourceUrl: "https://www.sggp.org.vn/tp-hcm-day-manh-chuyen-doi-so-dich-vu-cong-truc-tuyen-tai-quan-7-post758920.html",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    isFeatured: false
  },
  {
    id: "news-5",
    title: "Tăng cường công tác đảm bảo an ninh trật tự và PCCC tại 22 Khu phố thuộc Phường Tân Mỹ",
    category: "An ninh trật tự - PCCC",
    date: "05/08/2025",
    summary: "Công an Phường Tân Mỹ phối hợp cùng Ban chỉ huy 22 Khu phố ra quân đợt cao điểm kiểm tra an toàn PCCC tại các khu chung cư, nhà trọ và tuyến đường trọng điểm.",
    content: "Lực lượng Công an Phường Tân Mỹ đã tổ chức nhiều buổi tập huấn kỹ năng thoát nạn, kiểm tra thiết bị PCCC tại các chung cư Tân Mỹ, Belleza, Docklands, Green Valley và vận động 100% hộ gia đình trang bị bình chữa cháy cá nhân.",
    author: "Cổng Thông tin Điện tử TP.HCM",
    sourceName: "Cổng TTĐT TP.HCM",
    sourceUrl: "https://hochiminhcity.gov.vn/tin-tuc-su-kien/quan-7-tang-cuong-an-ninh-trat-tu-pccc-khu-dan-cu",
    imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=800&q=80",
    isFeatured: false
  }
];

export const ORGANIZATIONAL_STRUCTURE: OrgSection[] = [
  {
    id: "ban-thuong-vu",
    title: "1. Ban Thường vụ Đảng ủy Phường Tân Mỹ",
    bgColor: "bg-red-800 text-white",
    people: [
      { name: "Đồng chí Trần Chí Dũng", role: "Bí thư Đảng ủy", organization: "Đảng ủy phường", note: "Chủ tịch HĐND Phường" },
      { name: "Đồng chí Nguyễn Dũng Hùng", role: "Phó Bí thư Đảng ủy", organization: "Đảng ủy phường", note: "Thường trực Đảng ủy" },
      { name: "Đồng chí Nguyễn Thị Bé Ngoan", role: "Phó Bí thư Đảng ủy, Chủ tịch UBND", organization: "UBND Phường", note: "Chủ tịch Ủy ban Nhân dân" },
      { name: "Đồng chí Nguyễn Đoàn Chí Hiếu", role: "Chủ nhiệm UBKT", organization: "Ủy ban Kiểm tra Đảng ủy" },
      { name: "Đồng chí Phạm Thị Thúy Hà", role: "Chủ tịch MTTQ", organization: "Ủy ban MTTQ Việt Nam Phường" },
      { name: "Đồng chí Bùi Quang Tuyên", role: "Phó Chủ tịch HĐND", organization: "Thường trực HĐND Phường" },
      { name: "Đồng chí Nguyễn Bá Trương", role: "Trưởng Công an", organization: "Công an Phường Tân Mỹ" },
      { name: "Đồng chí Thái Bình Trung", role: "Chỉ huy trưởng", organization: "Ban Chỉ huy Quân sự Phường" },
      { name: "Đồng chí Nguyễn Thị Hồng Loan", role: "Phó Chủ tịch UBND", organization: "UBND Phường", note: "Phó trưởng ban Ban KT-NS HĐND" }
    ]
  },
  {
    id: "thuong-truc-hdnd",
    title: "2. Thường trực Hội đồng Nhân dân (HĐND) Phường",
    bgColor: "bg-blue-900 text-white",
    people: [
      { name: "Đồng chí Trần Chí Dũng", role: "Chủ tịch HĐND", organization: "HĐND Phường", note: "Bí thư Đảng ủy Phường" },
      { name: "Đồng chí Bùi Quang Tuyên", role: "Phó Chủ tịch HĐND", organization: "HĐND Phường" },
      { name: "Đồng chí Nguyễn Thị Hồng Loan", role: "Phó trưởng ban Ban KT-NS", organization: "Ban Kinh tế - Ngân sách HĐND", note: "Phó Chủ tịch UBND Phường" },
      { name: "Đồng chí Đỗ Anh Thi", role: "Phó trưởng ban Ban VH-XH", organization: "Ban Văn hóa - Xã hội HĐND" }
    ]
  },
  {
    id: "thuong-truc-ubnd",
    title: "3. Thường trực Ủy ban Nhân dân (UBND) Phường",
    bgColor: "bg-emerald-800 text-white",
    people: [
      { name: "Đồng chí Nguyễn Thị Bé Ngoan", role: "Chủ tịch UBND Phường", organization: "UBND Phường", note: "Phó Bí thư Đảng ủy Phường" },
      { name: "Đồng chí Nguyễn Thị Hồng Loan", role: "Phó Chủ tịch UBND Phường", organization: "UBND Phường" },
      { name: "Đồng chí Phan Minh Hoàng", role: "Phó Chủ tịch UBND Phường", organization: "UBND Phường" },
      { name: "Đồng chí Nguyễn Trường Giang", role: "Phó Chủ tịch UBND Phường", organization: "UBND Phường" }
    ]
  },
  {
    id: "ban-thuong-truc-mttq",
    title: "4. Ban Thường trực Ủy ban MTTQ Việt Nam Phường",
    bgColor: "bg-amber-800 text-white",
    people: [
      { name: "Đồng chí Phạm Thị Thúy Hà", role: "Chủ tịch", organization: "UB.MTTQVN Phường" },
      { name: "Đồng chí Nguyễn Thị Kim Ngân", role: "Phó Chủ tịch (Phụ trách Phụ nữ)", organization: "UB.MTTQVN Phường" },
      { name: "Đồng chí Nguyễn Thị Xuân Trinh", role: "Phó Chủ tịch (Phụ trách Công đoàn)", organization: "UB.MTTQVN Phường" }
    ]
  }
];

// Official Leader Directory across 22 Khu phố (as confirmed by Official Documents dated July 31, 2026 and Official Map)
export interface KhuPhoLeader {
  kpNumber: number;
  nameKP: string;
  areaHa?: string;
  householdCount?: string;
  frontLeader: { name: string; birthYear?: string; phone: string; address?: string };
  ccbLeader: { name: string; birthYear?: string; phone: string; address?: string };
  womenLeader: { name: string; birthYear?: string; phone: string };
  youthLeader?: { name: string; birthYear?: string; phone: string; address?: string };
}

export const KHU_PHO_DIRECTORY: KhuPhoLeader[] = [
  {
    kpNumber: 1, nameKP: "Khu phố 1", areaHa: "20.9 ha", householdCount: "1.376 hộ",
    frontLeader: { name: "Bà Huỳnh Hồng Thắm", birthYear: "1958", phone: "0908.162.697", address: "183 đường số 1, khu phố 1" },
    ccbLeader: { name: "Bà Nguyễn Thị Anh Thơ", birthYear: "1963", phone: "0903.824.336", address: "219 Nguyễn Thị Thập, khu phố 1" },
    womenLeader: { name: "Bà Lê Ngọc Năm", birthYear: "1971", phone: "0902.741.383" }
  },
  {
    kpNumber: 2, nameKP: "Khu phố 2", areaHa: "5.25 ha", householdCount: "1.147 hộ",
    frontLeader: { name: "Bà Trần Thị Mai Loan", birthYear: "1965", phone: "0905.229.878", address: "175 Nguyễn Thị Thập, khu phố 2" },
    ccbLeader: { name: "Ông Bùi Hồng Lạc", birthYear: "1948", phone: "0909.241.945", address: "119/3B Nguyễn Thị Thập, khu phố 2" },
    womenLeader: { name: "Bà Nguyễn Thị Hương", birthYear: "1961", phone: "0906.511.845" }
  },
  {
    kpNumber: 3, nameKP: "Khu phố 3 (Chung cư Tân Mỹ)", areaHa: "14.2 ha", householdCount: "1.348 hộ",
    frontLeader: { name: "Bà Nguyễn Thị Thu Hương", birthYear: "1980", phone: "0392.743.139", address: "17 đường số 2, khu phố 3" },
    ccbLeader: { name: "Ông Nguyễn Mạnh Hiền", birthYear: "1955", phone: "0978.729.075", address: "8A đường 12, khu phố 3" },
    womenLeader: { name: "Bà Lê Ngọc Năm", birthYear: "1971", phone: "0902.741.383" },
    youthLeader: { name: "Phạm Anh Hào", birthYear: "1998", phone: "0703.246.374", address: "A4.07 Chung cư Tân Mỹ, khu phố 3" }
  },
  {
    kpNumber: 4, nameKP: "Khu phố 4", areaHa: "14.23 ha", householdCount: "1.114 hộ",
    frontLeader: { name: "Ông Nguyễn Văn Toại", birthYear: "1975", phone: "0968.831.665", address: "103 đường Nguyễn Thị Thập, khu phố 4" },
    ccbLeader: { name: "Ông Nguyễn Văn Toại", birthYear: "1975", phone: "0968.831.665", address: "103 đường Nguyễn Thị Thập, khu phố 4" },
    womenLeader: { name: "Bà Nguyễn Thị Hương", birthYear: "1961", phone: "0906.511.845" },
    youthLeader: { name: "Phan Hồng Ngọc", birthYear: "2000", phone: "0703.203.450", address: "Hẻm 103/58 Nguyễn Thị Thập, khu phố 4" }
  },
  {
    kpNumber: 5, nameKP: "Khu phố 5 (Chung cư Docklands)", areaHa: "9.4 ha", householdCount: "1.051 hộ",
    frontLeader: { name: "Ông Phạm Minh Trung", birthYear: "1984", phone: "0908.942.946", address: "K14-05 Chung cư Docklands, đường Nguyễn Thị Thập, khu phố 5" },
    ccbLeader: { name: "Ông Vũ Đức Thìn", birthYear: "1952", phone: "0903.347.639", address: "45/31 Nguyễn Thị Thập, khu phố 5" },
    womenLeader: { name: "Bà Nguyễn Thị Thu Hà", birthYear: "1978", phone: "0908.292.780" }
  },
  {
    kpNumber: 6, nameKP: "Khu phố 6 (Green Valley & Scenic Valley)", areaHa: "165.6 ha", householdCount: "1.571 hộ",
    frontLeader: { name: "Bà Trần Ngọc Minh Thư", birthYear: "1984", phone: "0918.885.527", address: "C7.01 Chung cư Green Valley, đường Nguyễn Đổng Chi, khu phố 6" },
    ccbLeader: { name: "Bà Nguyễn Thị Hồng Hạnh", birthYear: "1960", phone: "0909.161.060", address: "E.02 Chung cư Scenic Valley 1, khu phố 6" },
    womenLeader: { name: "Bà Trương Thị Thúy Hồng", birthYear: "1984", phone: "0981.821.035" }
  },
  {
    kpNumber: 7, nameKP: "Khu phố 7 (Chung cư Riviera Point)", areaHa: "25.5 ha", householdCount: "1.597 hộ",
    frontLeader: { name: "Bà Hoàng Ánh Tuyết", birthYear: "1971", phone: "0772.717.378", address: "20/2 Phú Thuận, khu phố 7" },
    ccbLeader: { name: "Ông Vũ Ngọc Long", birthYear: "1950", phone: "0913.129.840", address: "T5.31.01 Chung cư Riviera Point, số 2 Nguyễn Văn Tưởng, khu phố 7" },
    womenLeader: { name: "Bà Đoàn Thị Minh Hiền", birthYear: "1966", phone: "0972.808.921" },
    youthLeader: { name: "Nguyễn Trần Khôi Vĩ", birthYear: "2006", phone: "0902.506.081", address: "730/7/7 Huỳnh Tấn Phát, khu phố 7" }
  },
  {
    kpNumber: 8, nameKP: "Khu phố 8", areaHa: "19.6 ha", householdCount: "969 hộ",
    frontLeader: { name: "Ông Ngô Thành Thơ", birthYear: "1991", phone: "0986.494.837", address: "860/35 Huỳnh Tấn Phát, khu phố 8" },
    ccbLeader: { name: "Ông Hồ Văn Thai", birthYear: "1960", phone: "0987.990.176", address: "856 Huỳnh Tấn Phát, khu phố 8" },
    womenLeader: { name: "Bà Nguyễn Thị Tuyết Hằng", birthYear: "1995", phone: "0902.090.595" },
    youthLeader: { name: "Ngô Thị Ngọc Trầm", birthYear: "2001", phone: "0933.294.450", address: "860/35 Huỳnh Tấn Phát, khu phố 8" }
  },
  {
    kpNumber: 9, nameKP: "Khu phố 9 (Chung cư Cảnh Viên 1, 2, 3)", areaHa: "18.5 ha", householdCount: "875 hộ",
    frontLeader: { name: "Ông Phạm Anh Hùng", birthYear: "1961", phone: "0903.802.270", address: "AB6.8 Chung cư Cảnh Viên 2A, đường số 17, khu phố 9" },
    ccbLeader: { name: "Ông Lê Tuấn Hải", birthYear: "1968", phone: "0903.825.656", address: "Chi hội liên KP 9, 10, 11 - B9.03 Cảnh Viên (S5-2), KP11" },
    womenLeader: { name: "Bà Hà Thị Nguyệt Ánh", birthYear: "1990", phone: "0907.968.338" }
  },
  {
    kpNumber: 10, nameKP: "Khu phố 10 (Chung cư Riverside Residence)", areaHa: "46.1 ha", householdCount: "933 hộ",
    frontLeader: { name: "Ông Huỳnh Nam Trung", birthYear: "1988", phone: "0968.100.525", address: "DN 1-9 Chung cư Riverside Residence, Nguyễn Lương Bằng, khu phố 10" },
    ccbLeader: { name: "Ông Lê Tuấn Hải", birthYear: "1968", phone: "0903.825.656", address: "Chi hội liên KP 9, 10, 11 - B9.03 Cảnh Viên (S5-2), KP11" },
    womenLeader: { name: "Bà Lê Kim Hoa", birthYear: "1968", phone: "0903.989.986" }
  },
  {
    kpNumber: 11, nameKP: "Khu phố 11 (Chung cư Mỹ Viên & Mỹ Khang)", areaHa: "58.3 ha", householdCount: "1.005 hộ",
    frontLeader: { name: "Bà Lê Thị Phương Phượng", birthYear: "1958", phone: "0903.759.026", address: "A4.4 Chung cư Mỹ Viên, đường số 20, khu phố 11" },
    ccbLeader: { name: "Ông Lê Tuấn Hải", birthYear: "1968", phone: "0903.825.656", address: "B9.03 Cảnh viên (S5-2), khu phố 11" },
    womenLeader: { name: "Bà Lê Kim Hoa", birthYear: "1968", phone: "0903.989.986" }
  },
  {
    kpNumber: 12, nameKP: "Khu phố 12", areaHa: "12.6 ha", householdCount: "1.601 hộ",
    frontLeader: { name: "Bà Đoàn Thị Thu Hương", birthYear: "1978", phone: "0908.405.438", address: "994a/75a3 Huỳnh Tấn Phát, khu phố 12" },
    ccbLeader: { name: "Ông Nguyễn Văn Giàu", birthYear: "1965", phone: "0909.432.819", address: "18/3A khu phố 12, phường Tân Mỹ" },
    womenLeader: { name: "Bà Huỳnh Thị Kim Mai", birthYear: "1985", phone: "0906.758.597" }
  },
  {
    kpNumber: 13, nameKP: "Khu phố 13", areaHa: "12.9 ha", householdCount: "1.415 hộ",
    frontLeader: { name: "Ông Trần Thanh Liêm", birthYear: "1967", phone: "0913.748.846", address: "1092/7 Huỳnh Tấn Phát, khu phố 13" },
    ccbLeader: { name: "Ông Trần Văn Định", birthYear: "1960", phone: "0903.820.262", address: "1206/21B, khu phố 13" },
    womenLeader: { name: "Bà Nguyễn Thị Ngọc Ánh", birthYear: "1959", phone: "0908.686.270" }
  },
  {
    kpNumber: 14, nameKP: "Khu phố 14 (KDC Phú Mỹ)", areaHa: "25.4 ha", householdCount: "1.049 hộ",
    frontLeader: { name: "Ông Nguyễn Đăng Châm", birthYear: "1959", phone: "0981.531.357", address: "Số 17, đường số 5, KDC Phú Mỹ, khu phố 14" },
    ccbLeader: { name: "Ông Nguyễn Viết Huấn", birthYear: "1949", phone: "0983.992.031", address: "24 đường 14 KDC Phú Mỹ, khu phố 14" },
    womenLeader: { name: "Bà Nguyễn Thị Kim Oanh", birthYear: "1977", phone: "0906.200.970" }
  },
  {
    kpNumber: 15, nameKP: "Khu phố 15", areaHa: "41.2 ha", householdCount: "1.342 hộ",
    frontLeader: { name: "Bà Ngô Thị Rượi", birthYear: "1963", phone: "0779.305.305", address: "1506/3/2 đường Huỳnh Tấn Phát, khu phố 15" },
    ccbLeader: { name: "Ông Phạm Văn Cương", birthYear: "1954", phone: "0908.365.330", address: "1422/18 Huỳnh Tấn Phát, khu phố 15" },
    womenLeader: { name: "Bà Trần Thị Kim Thanh", birthYear: "1972", phone: "0763.053.477" },
    youthLeader: { name: "Lưu Hoàng Long", birthYear: "2003", phone: "0898.752.601", address: "36/6 Phạm Hữu Lầu, khu phố 15" }
  },
  {
    kpNumber: 16, nameKP: "Khu phố 16 (Chung cư Boulevard)", areaHa: "16.3 ha", householdCount: "1.513 hộ",
    frontLeader: { name: "Bà Nguyễn Thị Hiền", birthYear: "1978", phone: "0918.759.557", address: "B1.07.12 Chung cư Boulevard, đường Nguyễn Lương Bằng, khu phố 16" },
    ccbLeader: { name: "Ông Trần Văn Kỳ", birthYear: "1965", phone: "0909.271.041", address: "62/1 Huỳnh Tấn Phát, khu phố 16" },
    womenLeader: { name: "Bà Nguyễn Thị Hương Nguyền", birthYear: "1967", phone: "0903.646.715" }
  },
  {
    kpNumber: 17, nameKP: "Khu phố 17 (Chung cư Belleza Lô C1-C2)", areaHa: "50.5 ha", householdCount: "765 hộ",
    frontLeader: { name: "Ông Nguyễn Quang Huy", birthYear: "1962", phone: "0983.714.520", address: "A9.06 Chung cư Belleza, khu phố 17" },
    ccbLeader: { name: "Ông Trương Hồng Thanh", birthYear: "1979", phone: "0902.918.113", address: "C2.10.19 Chung cư Belleza, khu phố 17" },
    womenLeader: { name: "Bà Phan Kim Phượng", birthYear: "1963", phone: "0902.483.745" },
    youthLeader: { name: "Huỳnh Ngọc Trân", birthYear: "2007", phone: "0939.004.801", address: "C1.01.13 Chung cư Belleza, khu phố 17" }
  },
  {
    kpNumber: 18, nameKP: "Khu phố 18 (Chung cư Belleza Lô D, E)", areaHa: "2.26 ha", householdCount: "754 hộ",
    frontLeader: { name: "Bà Phan Thị Thanh Nhàn", birthYear: "1988", phone: "0909.259.377", address: "E25.06.07 Chung cư Belleza, khu phố 18" },
    ccbLeader: { name: "Ông Đoàn Tất Vang", birthYear: "1958", phone: "0903.134.597", address: "E27.07.01 Chung cư Belleza, khu phố 18" },
    womenLeader: { name: "Bà Nguyễn Thị Thanh Hằng", birthYear: "1978", phone: "0902.221.078" }
  },
  {
    kpNumber: 19, nameKP: "Khu phố 19 (TĐC Phạm Hữu Lầu & KDC X51)", areaHa: "36.1 ha", householdCount: "933 hộ",
    frontLeader: { name: "Ông Dương Văn Đương", birthYear: "1959", phone: "0903.186.720", address: "B45 đường D5A TĐC Phạm Hữu Lầu, khu phố 19" },
    ccbLeader: { name: "Ông Nguyễn Văn Nhiên", birthYear: "1958", phone: "0903.632.351", address: "A10 KDC X51, khu phố 19" },
    womenLeader: { name: "Bà Lưu Thị Hà", birthYear: "1969", phone: "0774.109.408" },
    youthLeader: { name: "Huỳnh Tấn Phát", birthYear: "1997", phone: "0933.212.051", address: "A40 đường D5A, khu phố 19" }
  },
  {
    kpNumber: 20, nameKP: "Khu phố 20 (KDC Phạm Hữu Lầu)", areaHa: "12.8 ha", householdCount: "1.145 hộ",
    frontLeader: { name: "Bà Phan Ngọc Hương", birthYear: "1963", phone: "0903.014.075", address: "115/28/8/3 đường Phạm Hữu Lầu, khu phố 20" },
    ccbLeader: { name: "Ông Trần Ngọc Lợi", birthYear: "1957", phone: "0965.339.988", address: "165 Phạm Hữu Lầu, khu phố 20" },
    womenLeader: { name: "Bà Đỗ Thị Kim Hoa", birthYear: "1969", phone: "0931.400.398" },
    youthLeader: { name: "Nguyễn Trần Anh Khoa", birthYear: "2000", phone: "0936.757.216", address: "02 Lô B đường D4, KTC Phạm Hữu Lầu, khu phố 20" }
  },
  {
    kpNumber: 21, nameKP: "Khu phố 21 (Chung cư Đức Khải Lô A)", areaHa: "7.5 ha", householdCount: "1.311 hộ",
    frontLeader: { name: "Bà Lê Kiều Anh", birthYear: "1966", phone: "0912.510.164", address: "A3-25.04 Chung cư Đức Khải, đường 15B, khu phố 21" },
    ccbLeader: { name: "Ông Phan Tuấn Hợi", birthYear: "1959", phone: "0827.976.677", address: "A4.06.05 Chung cư Đức Khải, khu phố 21" },
    womenLeader: { name: "Bà Phạm Thị Bích Vân", birthYear: "1985", phone: "0907.060.980" },
    youthLeader: { name: "Nguyễn Như Quỳnh", birthYear: "2006", phone: "0931.429.026", address: "A4.09.07 Chung cư Đức Khải, khu phố 21" }
  },
  {
    kpNumber: 22, nameKP: "Khu phố 22 (Chung cư Đức Khải Lô B)", areaHa: "6.0 ha", householdCount: "1.184 hộ",
    frontLeader: { name: "Ông Nguyễn Ngọc Tuấn", birthYear: "1975", phone: "0983.334.865", address: "B2.06.10 Chung cư Đức Khải, khu phố 22" },
    ccbLeader: { name: "Ông Nguyễn Ngọc Tuấn", birthYear: "1975", phone: "0983.334.865", address: "B2.06.10 Chung cư Đức Khải, khu phố 22" },
    womenLeader: { name: "Bà Triệu Thị Tâm", birthYear: "1955", phone: "0938.195.839" },
    youthLeader: { name: "Nguyễn Thùy Linh", birthYear: "2006", phone: "0981.912.175", address: "B2.06.10 Chung cư Đức Khải, khu phố 22" }
  }
];

export const ADMINISTRATIVE_PROCEDURES: AdministrativeProcedure[] = [
  {
    id: "proc-1",
    code: "TP-HT-01",
    name: "Đăng ký khai sinh cho trẻ em sinh ra trong nước",
    field: "Tư pháp - Hộ tịch",
    duration: "01 ngày làm việc",
    fee: "Miễn phí (Đăng ký đúng hạn)",
    description: "Thủ tục đăng ký khai sinh cho trẻ em mới sinh có cha hoặc mẹ đăng ký thường trú/tạm trú tại Phường Tân Mỹ.",
    requiredDocuments: [
      "Tờ khai đăng ký khai sinh (theo mẫu)",
      "Giấy chứng sinh do cơ sở y tế cấp (Bản gốc)",
      "Văn bản ủy quyền (nếu ủy quyền thực hiện)",
      "Căn cước công dân của cha, mẹ hoặc người nộp hồ sơ"
    ],
    submissionOnlineUrl: "https://dichvucong.bocongan.gov.vn/?home=1"
  },
  {
    id: "proc-2",
    code: "TP-HT-02",
    name: "Cấp Giấy xác nhận tình trạng hôn nhân",
    field: "Tư pháp - Hộ tịch",
    duration: "03 ngày làm việc",
    fee: "15.000 VNĐ / bản",
    description: "Cấp giấy xác nhận tình trạng độc thân hoặc chưa kết hôn để làm thủ tục kết hôn, vay vốn ngân hàng, mua bán bất động sản...",
    requiredDocuments: [
      "Tờ khai cấp Giấy xác nhận tình trạng hôn nhân",
      "Thẻ Căn cước công dân (bản sao đính kèm bản chính đối chiếu)",
      "Bản án/Quyết định ly hôn đã có hiệu lực (nếu đã ly hôn)",
      "Giấy chứng tử của vợ/chồng (nếu vợ/chồng đã chết)"
    ],
    submissionOnlineUrl: "https://dichvucong.bocongan.gov.vn/?home=1"
  },
  {
    id: "proc-3",
    code: "TP-HT-03",
    name: "Cấp bản sao trích lục hộ tịch (Khai sinh, Kết hôn, Khai tử)",
    field: "Tư pháp - Hộ tịch",
    duration: "Trong ngày (ngay khi tiếp nhận)",
    fee: "8.000 VNĐ / bản sao",
    description: "Cấp trích lục dữ liệu hộ tịch từ cơ sở dữ liệu điện tử cho người dân.",
    requiredDocuments: [
      "Tờ khai yêu cầu cấp bản sao trích lục hộ tịch",
      "Giấy tờ tùy thân hợp lệ của người yêu cầu"
    ],
    submissionOnlineUrl: "https://dichvucong.bocongan.gov.vn/?home=1"
  },
  {
    id: "proc-4",
    code: "DT-XD-01",
    name: "Cấp phép sửa chữa, cải tạo nhà ở gia đình",
    field: "Đô thị - Xây dựng",
    duration: "07 ngày làm việc",
    fee: "50.000 VNĐ",
    description: "Cấp giấy phép cải tạo, sửa chữa công trình nhà ở không làm thay đổi kết cấu chịu lực chính.",
    requiredDocuments: [
      "Đơn đề nghị cấp giấy phép sửa chữa, cải tạo",
      "Bản sao giấy tờ chứng minh quyền sử dụng đất & sở hữu nhà ở",
      "Bản vẽ hiện trạng & bản vẽ sửa chữa kiến trúc"
    ],
    submissionOnlineUrl: "https://dichvucong.bocongan.gov.vn/?home=1"
  },
  {
    id: "proc-5",
    code: "LDTBXH-01",
    name: "Giải quyết trợ cấp xã hội hàng tháng cho người cao tuổi / người khuyết tật",
    field: "Lao động - TBXH",
    duration: "10 ngày làm việc",
    fee: "Miễn phí",
    description: "Tiếp nhận hồ sơ xét duyệt hưởng trợ cấp xã hội đối với đối tượng bảo trợ xã hội trên địa bàn Phường Tân Mỹ.",
    requiredDocuments: [
      "Tờ khai thông tin người hưởng trợ cấp xã hội",
      "Bản sao Giấy xác nhận mức độ khuyết tật (đối với người khuyết tật)",
      "Bản sao Căn cước công dân"
    ],
    submissionOnlineUrl: "https://dichvucong.bocongan.gov.vn/?home=1"
  }
];

export const DTI_CATEGORIES: DtiCategory[] = [
  { id: "the-che", name: "1. Thể chế số", score: 95.0, maxScore: 100, description: "Ban hành các quy chế, kế hoạch chuyển đổi số và kinh phí thực hiện đầy đủ." },
  { id: "ha-tang", name: "2. Hạ tầng số", score: 138.5, maxScore: 150, description: "100% cán bộ có máy tính kết nối mạng LAN an toàn, phủ sóng Wifi miễn phí tại Một cửa." },
  { id: "nhan-luc", name: "3. Nhân lực số", score: 92.0, maxScore: 100, description: "100% công chức hoàn thành các khóa đào tạo nâng cao kỹ năng ứng dụng AI & an toàn thông tin." },
  { id: "an-toan", name: "4. An toàn thông tin số", score: 90.0, maxScore: 100, description: "Trang bị chữ ký số chuyên dùng, sao lưu dữ liệu tự động, phòng chống độc hại." },
  { id: "chinh-quyen", name: "5. Hoạt động Chính quyền số", score: 235.0, maxScore: 250, description: "Tỷ lệ xử lý hồ sơ dịch vụ công trực tuyến toàn trình đạt 98.2%, ký số 100% văn bản." },
  { id: "kinh-te", name: "6. Kinh tế số", score: 115.0, maxScore: 150, description: "Thúc đẩy 95% hộ kinh doanh tại Chợ Tân Mỹ và các tuyến đường chính áp dụng thanh toán QR Code." },
  { id: "xa-hoi", name: "7. Xã hội số", score: 120.0, maxScore: 150, description: "96% cư dân kích hoạt VNeID Mức 2 và cài đặt ứng dụng phản ánh hiện trường TP.HCM." }
];

export const EDUCATIONAL_INSTITUTIONS = [
  { name: "Trường THCS Nguyễn Hữu Thọ", type: "THCS", address: "Đường Lâm Văn Bền / Tân Mỹ", note: "Trường chuẩn quốc gia chất lượng cao" },
  { name: "Trường Tiểu học Tân Mỹ", type: "Tiểu học", address: "Đường Tân Mỹ, Phường Tân Mỹ", note: "Đạt chuẩn cơ sở vật chất mức độ 2" },
  { name: "Trường Mầm non Tân Mỹ", type: "Mầm non", address: "Khu phố 2, Phường Tân Mỹ", note: "Trường công lập đạt chuẩn" },
  { name: "Trường Đại học Nguyễn Tất Thành (Cơ sở Tân Mỹ)", type: "Đại học", address: "Đường Nguyễn Thị Thập", note: "Đào tạo đa ngành chất lượng" }
];

export const HEALTHCARE_FACILITIES = [
  { name: "Bệnh viện FV (FV Hospital)", address: "Số 6 Nguyễn Lương Bằng / Tân Mỹ", role: "Bệnh viện đa khoa quốc tế hàng đầu" },
  { name: "Bệnh viện Đa khoa (Nguyễn Thị Thập)", address: "Đường Nguyễn Thị Thập, Phường Tân Mỹ", role: "Bệnh viện hạng II trên địa bàn P.Tân Mỹ" },
  { name: "Trạm Y tế Phường Tân Mỹ", address: "Số 104 Nguyễn Thị Thập, Phường Tân Mỹ", role: "Chăm sóc sức khỏe ban đầu & tiêm chủng" }
];
