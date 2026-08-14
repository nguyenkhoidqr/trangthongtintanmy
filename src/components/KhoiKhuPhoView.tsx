import React, { useState, useRef } from 'react';
import { KHU_PHO_DIRECTORY, KhuPhoLeader } from '../data/wardData';
import { NavTab } from '../types';
import { 
  Building2, 
  MapPin, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Users, 
  ExternalLink, 
  MessageSquare,
  Globe,
  Map,
  Layers,
  Compass,
  GraduationCap,
  Building,
  Info
} from 'lucide-react';

interface KPDetailInfo {
  kpNumber: number;
  subtitle: string;
  populationEst: string;
  density: string;
  description: string;
  keyPlaces: { name: string; address: string; type: 'ubnd' | 'school' | 'office' | 'hospital' | 'mall' }[];
  mapCoords: { lat: number; lng: number };
}

const KP_DETAILS_MAP: Record<number, KPDetailInfo> = {
  1: {
    kpNumber: 1,
    subtitle: "Trụ sở UBND Phường Tân Mỹ, đường Nguyễn Thị Thập",
    populationEst: "4.800 người",
    density: "23.000 người/km²",
    description: "Khu phố 1 là trung tâm hành chính của Phường Tân Mỹ, đặt trụ sở UBND Phường, Trạm y tế và Trường Tiểu học Lê Văn Tám. Dân cư lâu đời, cơ sở hạ tầng hoàn thiện.",
    keyPlaces: [
      { name: "Trụ sở UBND Phường Tân Mỹ", address: "Số 7 Tân Phú, Khu đô thị Phú Mỹ Hưng, Tân Mỹ, Hồ Chí Minh", type: "ubnd" },
      { name: "Trường Tiểu học Lê Văn Tám", address: "Đường Nguyễn Thị Thập, KP1", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 1", address: "183 Đường số 1, KP1", type: "office" }
    ],
    mapCoords: { lat: 10.7328, lng: 106.7183 }
  },
  2: {
    kpNumber: 2,
    subtitle: "Trục đường Nguyễn Thị Thập, gần Chợ Tân Mỹ",
    populationEst: "4.200 người",
    density: "22.500 người/km²",
    description: "Khu phố 2 nằm dọc trục đường Nguyễn Thị Thập, tập trung nhiều hộ kinh doanh dịch vụ, thương mại sầm uất và Trường Mầm non Tân Mỹ.",
    keyPlaces: [
      { name: "Trường Mầm non Tân Mỹ", address: "Khu phố 2, Phường Tân Mỹ", type: "school" },
      { name: "Khu thương mại dịch vụ Nguyễn Thị Thập", address: "Trục đường Nguyễn Thị Thập, KP2", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 2", address: "175 Nguyễn Thị Thập, KP2", type: "office" }
    ],
    mapCoords: { lat: 10.7335, lng: 106.7190 }
  },
  3: {
    kpNumber: 3,
    subtitle: "Cụm Chung cư Tân Mỹ & đường nội bộ số 2, số 12",
    populationEst: "4.900 người",
    density: "24.500 người/km²",
    description: "Khu phố 3 bao gồm cụm Chung cư Tân Mỹ và các khu nhà ở liền kề. Môi trường sống văn minh, an toàn với hệ thống tự quản chung cư hiện đại.",
    keyPlaces: [
      { name: "Cụm Chung cư Tân Mỹ", address: "Đường số 2 / Đường 12, KP3", type: "office" },
      { name: "Trạm Y tế Phường Tân Mỹ (lân cận)", address: "Đường Nguyễn Thị Thập, Phường Tân Mỹ", type: "hospital" },
      { name: "Văn phòng Ban điều hành Khu phố 3", address: "17 Đường số 2, KP3", type: "office" }
    ],
    mapCoords: { lat: 10.7310, lng: 106.7170 }
  },
  4: {
    kpNumber: 4,
    subtitle: "Khu vực hẻm 103 Nguyễn Thị Thập & lân cận",
    populationEst: "4.000 người",
    density: "21.800 người/km²",
    description: "Khu phố 4 kết nối trực tiếp ra đường Nguyễn Thị Thập, có mật độ dân cư đông đúc, tổ chức cộng đồng đoàn kết, phát triển kinh tế hộ gia đình.",
    keyPlaces: [
      { name: "Khu thương mại dịch vụ Nguyễn Thị Thập", address: "103 Nguyễn Thị Thập, KP4", type: "mall" },
      { name: "Trường THCS Nguyễn Hữu Thọ (lân cận)", address: "Đường Lâm Văn Bền / Tân Mỹ", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 4", address: "103 Đường Nguyễn Thị Thập, KP4", type: "office" }
    ],
    mapCoords: { lat: 10.7340, lng: 106.7160 }
  },
  5: {
    kpNumber: 5,
    subtitle: "Chung cư Docklands & khu nhà ở Nguyễn Thị Thập",
    populationEst: "3.800 người",
    density: "20.200 người/km²",
    description: "Khu phố 5 gắn liền với dự án Chung cư Docklands Saigon và các khu nhà ở hiện đại ven đường Nguyễn Thị Thập, không gian sống xanh sạch.",
    keyPlaces: [
      { name: "Chung cư Docklands Saigon", address: "99 Nguyễn Thị Thập, KP5", type: "office" },
      { name: "Bệnh viện FV (lân cận)", address: "Số 6 Nguyễn Lương Bằng, Tân Mỹ", type: "hospital" },
      { name: "Văn phòng Ban điều hành Khu phố 5", address: "45/31 Nguyễn Thị Thập, KP5", type: "office" }
    ],
    mapCoords: { lat: 10.7320, lng: 106.7210 }
  },
  6: {
    kpNumber: 6,
    subtitle: "Khu đô thị Phú Mỹ Hưng (Green Valley & Scenic Valley)",
    populationEst: "5.500 người",
    density: "18.500 người/km²",
    description: "Khu phố 6 tọa lạc tại khu đô thị Phú Mỹ Hưng với cụm Chung cư Green Valley & Scenic Valley, hạ tầng đô thị cao cấp, môi trường sinh thái chuẩn quốc tế.",
    keyPlaces: [
      { name: "Chung cư Green Valley & Scenic Valley", address: "Đường Nguyễn Đổng Chi, Phú Mỹ Hưng, KP6", type: "office" },
      { name: "Công viên Hồ Bán Nguyệt & Crescent Mall", address: "Đường Tôn Dật Tiên, Phú Mỹ Hưng", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 6", address: "Block Green Valley, KP6", type: "office" }
    ],
    mapCoords: { lat: 10.7290, lng: 106.7150 }
  },
  7: {
    kpNumber: 7,
    subtitle: "Chung cư Riviera Point & đường Phú Thuận",
    populationEst: "5.600 người",
    density: "22.000 người/km²",
    description: "Khu phố 7 nổi bật với phức hợp Chung cư Riviera Point cao cấp và tuyến đường Phú Thuận, hạ tầng giao thông kết nối hoàn hảo.",
    keyPlaces: [
      { name: "Phức hợp Chung cư Riviera Point", address: "Số 2 Nguyễn Văn Tưởng, KP7", type: "office" },
      { name: "Cầu Phú Thuận & Trục Phú Thuận", address: "Đường Phú Thuận, KP7", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 7", address: "20/2 Phú Thuận, KP7", type: "office" }
    ],
    mapCoords: { lat: 10.7305, lng: 106.7250 }
  },
  8: {
    kpNumber: 8,
    subtitle: "Tuyến đường Huỳnh Tấn Phát (Hẻm 856, 860)",
    populationEst: "3.500 người",
    density: "21.500 người/km²",
    description: "Khu phố 8 nằm sát trục Huỳnh Tấn Phát, dân cư gắn kết lâu đời, an ninh trật tự được giữ vững, tinh thần tương trợ cộng đồng cao.",
    keyPlaces: [
      { name: "Trục thương mại Huỳnh Tấn Phát", address: "Tuyến Huỳnh Tấn Phát, KP8", type: "mall" },
      { name: "Trường Tiểu học Tân Mỹ (lân cận)", address: "Đường Tân Mỹ, Phường Tân Mỹ", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 8", address: "860/35 Huỳnh Tấn Phát, KP8", type: "office" }
    ],
    mapCoords: { lat: 10.7350, lng: 106.7280 }
  },
  9: {
    kpNumber: 9,
    subtitle: "Chung cư Cảnh Viên 1, 2, 3 - Khu đô thị Phú Mỹ Hưng",
    populationEst: "3.200 người",
    density: "17.300 người/km²",
    description: "Khu phố 9 thuộc khu đô thị Phú Mỹ Hưng, bao gồm các block Chung cư Cảnh Viên 1, 2, 3 với công viên cây xanh thoáng mát, dân trí cao.",
    keyPlaces: [
      { name: "Cụm Chung cư Cảnh Viên 1, 2, 3", address: "Đường 17, Phú Mỹ Hưng, KP9", type: "office" },
      { name: "Công viên Nam Sài Gòn", address: "Khu Nam Viên, Phú Mỹ Hưng", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 9", address: "Cảnh Viên 2A, KP9", type: "office" }
    ],
    mapCoords: { lat: 10.7260, lng: 106.7180 }
  },
  10: {
    kpNumber: 10,
    subtitle: "Chung cư Riverside Residence - Đường Nguyễn Lương Bằng",
    populationEst: "3.400 người",
    density: "16.800 người/km²",
    description: "Khu phố 10 đặc trưng bởi dự án Riverside Residence bên bờ sông Rạch Đĩa, khu vực dân trí cao, môi trường sống xanh mát.",
    keyPlaces: [
      { name: "Chung cư Riverside Residence", address: "Nguyễn Lương Bằng, Phú Mỹ Hưng, KP10", type: "office" },
      { name: "Bệnh viện Tim Tâm Đức (lân cận)", address: "Đường Nguyễn Lương Bằng", type: "hospital" },
      { name: "Văn phòng Ban điều hành Khu phố 10", address: "Riverside Residence, KP10", type: "office" }
    ],
    mapCoords: { lat: 10.7240, lng: 106.7200 }
  },
  11: {
    kpNumber: 11,
    subtitle: "Chung cư Mỹ Viên & Mỹ Khang - Phú Mỹ Hưng",
    populationEst: "3.600 người",
    density: "18.000 người/km²",
    description: "Khu phố 11 là cụm chung cư Mỹ Viên & Mỹ Khang thuộc khu Nam Viên Phú Mỹ Hưng, không gian yên tĩnh, an ninh đảm bảo 24/7.",
    keyPlaces: [
      { name: "Chung cư Mỹ Viên & Mỹ Khang", address: "Đường số 20, Phú Mỹ Hưng, KP11", type: "office" },
      { name: "Trường Quốc tế Nam Sài Gòn (SSIS) (lân cận)", address: "Phú Mỹ Hưng", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 11", address: "A4.4 Chung cư Mỹ Viên, KP11", type: "office" }
    ],
    mapCoords: { lat: 10.7230, lng: 106.7190 }
  },
  12: {
    kpNumber: 12,
    subtitle: "Khu vực đường Huỳnh Tấn Phát (Hẻm 994A)",
    populationEst: "5.800 người",
    density: "25.200 người/km²",
    description: "Khu phố 12 giáp đường Huỳnh Tấn Phát, tuyến hẻm giao thông phát triển, cộng đồng dân cư lâu đời, kinh tế tiểu thương sầm uất.",
    keyPlaces: [
      { name: "Trục dịch vụ Huỳnh Tấn Phát", address: "Tuyến Huỳnh Tấn Phát, KP12", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 12", address: "18/3A Khu phố 12, Phường Tân Mỹ", type: "office" }
    ],
    mapCoords: { lat: 10.7360, lng: 106.7300 }
  },
  13: {
    kpNumber: 13,
    subtitle: "Tuyến hẻm Huỳnh Tấn Phát (Hẻm 1092, 1206)",
    populationEst: "5.100 người",
    density: "24.800 người/km²",
    description: "Khu phố 13 nằm dọc tuyến Huỳnh Tấn Phát, kinh tế hộ gia đình ổn định, các chi hội đoàn thể hoạt động năng nổ.",
    keyPlaces: [
      { name: "Khu dân cư Huỳnh Tấn Phát", address: "Hẻm 1092 / 1206 Huỳnh Tấn Phát, KP13", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 13", address: "1206/21B Khu phố 13", type: "office" }
    ],
    mapCoords: { lat: 10.7370, lng: 106.7320 }
  },
  14: {
    kpNumber: 14,
    subtitle: "Khu dân cư Phú Mỹ - Đường số 5",
    populationEst: "3.800 người",
    density: "19.500 người/km²",
    description: "Khu phố 14 bao quát KDC Phú Mỹ, quy hoạch đồng bộ, đường xá rộng rãi, hệ thống điện nước âm hiện đại, khu dân cư văn minh.",
    keyPlaces: [
      { name: "Khu dân cư Phú Mỹ", address: "Đường số 5, KDC Phú Mỹ, KP14", type: "mall" },
      { name: "Công viên KDC Phú Mỹ", address: "Đường số 14, KDC Phú Mỹ, KP14", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 14", address: "Số 17 Đường số 5, KDC Phú Mỹ, KP14", type: "office" }
    ],
    mapCoords: { lat: 10.7210, lng: 106.7260 }
  },
  15: {
    kpNumber: 15,
    subtitle: "Nút giao Huỳnh Tấn Phát - Phạm Hữu Lầu",
    populationEst: "4.800 người",
    density: "22.800 người/km²",
    description: "Khu phố 15 tiếp giáp đường Phạm Hữu Lầu, tuyến kết nối giao thông quan trọng phía Nam Phường, cộng đồng gắn kết.",
    keyPlaces: [
      { name: "Trục giao thông Huỳnh Tấn Phát - Phạm Hữu Lầu", address: "KP15", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 15", address: "1506/3/2 Đường Huỳnh Tấn Phát, KP15", type: "office" }
    ],
    mapCoords: { lat: 10.7190, lng: 106.7330 }
  },
  16: {
    kpNumber: 16,
    subtitle: "Chung cư Saigon South Boulevard - Đường Nguyễn Lương Bằng",
    populationEst: "5.400 người",
    density: "23.500 người/km²",
    description: "Khu phố 16 nổi bật với dự án Chung cư Saigon South Boulevard trên đường Nguyễn Lương Bằng, hạ tầng thương mại căn hộ hiện đại.",
    keyPlaces: [
      { name: "Chung cư Saigon South Boulevard", address: "Đường Nguyễn Lương Bằng, KP16", type: "office" },
      { name: "Khu thương mại dịch vụ Boulevard", address: "Tầng trệt Boulevard, KP16", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 16", address: "Block B1 Chung cư Boulevard, KP16", type: "office" }
    ],
    mapCoords: { lat: 10.7200, lng: 106.7220 }
  },
  17: {
    kpNumber: 17,
    subtitle: "Chung cư Belleza (Lô C1, C2) - Đường Phạm Hữu Lầu",
    populationEst: "2.800 người",
    density: "18.200 người/km²",
    description: "Khu phố 17 gồm các block Lô C1-C2 Chung cư Belleza, không gian sống văn minh, tiện ích nội khu phong phú, ban quản trị hoạt động bài bản.",
    keyPlaces: [
      { name: "Chung cư Belleza Lô C1 - C2", address: "Đường Phạm Hữu Lầu, KP17", type: "office" },
      { name: "Công viên sông Phú Xuân Belleza", address: "Đường Phạm Hữu Lầu, KP17", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 17", address: "C1.01.13 Chung cư Belleza, KP17", type: "office" }
    ],
    mapCoords: { lat: 10.7180, lng: 106.7240 }
  },
  18: {
    kpNumber: 18,
    subtitle: "Chung cư Belleza (Lô D, E) - Đường Phạm Hữu Lầu",
    populationEst: "2.700 người",
    density: "19.000 người/km²",
    description: "Khu phố 18 gồm Lô D, E Chung cư Belleza, cộng đồng cư dân đoàn kết, ban quản trị hoạt động hiệu quả, môi trường sống an toàn.",
    keyPlaces: [
      { name: "Chung cư Belleza Lô D - E", address: "Đường Phạm Hữu Lầu, KP18", type: "office" },
      { name: "Khu thể thao nội khu Belleza", address: "Nội khu Belleza, KP18", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 18", address: "E25.06.07 Chung cư Belleza, KP18", type: "office" }
    ],
    mapCoords: { lat: 10.7175, lng: 106.7245 }
  },
  19: {
    kpNumber: 19,
    subtitle: "Khu Tái định cư Phạm Hữu Lầu & KDC X51",
    populationEst: "3.400 người",
    density: "19.800 người/km²",
    description: "Khu phố 19 là Khu tái định cư Phạm Hữu Lầu & KDC X51, quy hoạch hạ tầng đồng bộ, đời sống người dân ngày càng phát triển.",
    keyPlaces: [
      { name: "Khu Tái định cư Phạm Hữu Lầu & KDC X51", address: "Đường D5A, KP19", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 19", address: "B45 Đường D5A TĐC Phạm Hữu Lầu, KP19", type: "office" }
    ],
    mapCoords: { lat: 10.7160, lng: 106.7280 }
  },
  20: {
    kpNumber: 20,
    subtitle: "Khu dân cư Phạm Hữu Lầu (Hẻm 115, 165)",
    populationEst: "4.100 người",
    density: "22.000 người/km²",
    description: "Khu phố 20 thuộc KDC Phạm Hữu Lầu, tuyến dân cư đông đúc, đời sống văn hóa tinh thần lành mạnh, an ninh trật tự tốt.",
    keyPlaces: [
      { name: "Khu dân cư Phạm Hữu Lầu", address: "115 & 165 Đường Phạm Hữu Lầu, KP20", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 20", address: "165 Phạm Hữu Lầu, KP20", type: "office" }
    ],
    mapCoords: { lat: 10.7150, lng: 106.7290 }
  },
  21: {
    kpNumber: 21,
    subtitle: "Chung cư Kỷ Nguyên Đức Khải (Lô A) - Đường 15B",
    populationEst: "4.700 người",
    density: "24.000 người/km²",
    description: "Khu phố 21 gồm Lô A Chung cư Đức Khải, dự án tái định cư & thương mại quy mô lớn, tiện ích đồng bộ, cộng đồng gắn kết.",
    keyPlaces: [
      { name: "Chung cư Đức Khải Lô A", address: "Đường 15B, KP21", type: "office" },
      { name: "Trường Mầm non / Khu tiện ích Lô A", address: "Nội khu Lô A Đức Khải, KP21", type: "school" },
      { name: "Văn phòng Ban điều hành Khu phố 21", address: "A3-25.04 Chung cư Đức Khải, KP21", type: "office" }
    ],
    mapCoords: { lat: 10.7140, lng: 106.7220 }
  },
  22: {
    kpNumber: 22,
    subtitle: "Chung cư Kỷ Nguyên Đức Khải (Lô B) - Đường 15B",
    populationEst: "4.200 người",
    density: "23.200 người/km²",
    description: "Khu phố 22 gồm Lô B Chung cư Đức Khải trên đường 15B, cộng đồng cư dân gắn kết, ban quản trị tự quản hoạt động thường xuyên.",
    keyPlaces: [
      { name: "Chung cư Đức Khải Lô B", address: "Đường 15B, KP22", type: "office" },
      { name: "Công viên ven sông Lô B Đức Khải", address: "Nội khu Lô B Đức Khải, KP22", type: "mall" },
      { name: "Văn phòng Ban điều hành Khu phố 22", address: "B2.06.10 Chung cư Đức Khải, KP22", type: "office" }
    ],
    mapCoords: { lat: 10.7130, lng: 106.7230 }
  }
};

interface KhoiKhuPhoViewProps {
  onSelectTab?: (tab: NavTab) => void;
}

export const KhoiKhuPhoView: React.FC<KhoiKhuPhoViewProps> = ({ onSelectTab }) => {
  const [selectedKpNumber, setSelectedKpNumber] = useState<number>(1);
  const [mapMode, setMapMode] = useState<'google' | 'sodo' | 'chedo' | 'diachinh'>('google');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Active KP data
  const activeKpData: KhuPhoLeader = KHU_PHO_DIRECTORY.find(kp => kp.kpNumber === selectedKpNumber) || KHU_PHO_DIRECTORY[0];
  const activeKpDetail: KPDetailInfo = KP_DETAILS_MAP[selectedKpNumber] || KP_DETAILS_MAP[1];

  const handleScrollPills = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -260 : 260;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Cadre count for header
  const cadreCount = [
    activeKpData.frontLeader,
    activeKpData.ccbLeader,
    activeKpData.womenLeader,
    activeKpData.youthLeader
  ].filter(Boolean).length;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      {/* 0. Uniform Top Header Banner */}
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>Danh mục Dữ liệu & Địa bàn 22 Khu phố - Phường Tân Mỹ</span>
        <span className="text-yellow-300 text-xs font-semibold">Cập nhật Địa giới hành chính 2026</span>
      </div>

      {/* 1. Breadcrumb & Quick Selector Bar */}
      <div className="bg-white p-3 rounded border border-slate-200 shadow-sm mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs">
        {/* Breadcrumb Path */}
        <div className="flex items-center gap-2 flex-wrap font-medium text-slate-600">
          <button 
            onClick={() => onSelectTab && onSelectTab('home')}
            className="text-[#004282] hover:underline flex items-center gap-1 font-bold"
          >
            <span>Trang chủ</span>
          </button>
          <span className="text-slate-300">›</span>
          <span className="text-slate-600 font-medium">Danh mục 22 Khu phố</span>
          <span className="text-slate-300">›</span>
          <span className="bg-blue-50 text-[#004282] border border-blue-200 px-2.5 py-0.5 rounded font-bold">
            {activeKpData.nameKP}
          </span>
        </div>

        {/* Right Dropdown: Chuyển nhanh địa bàn */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <span className="text-slate-600 font-bold text-[11px] sm:text-xs">Chuyển nhanh địa bàn:</span>
          <select
            value={selectedKpNumber}
            onChange={(e) => setSelectedKpNumber(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#004282] shadow-sm cursor-pointer"
          >
            {KHU_PHO_DIRECTORY.map((kp) => (
              <option key={kp.kpNumber} value={kp.kpNumber}>
                {kp.nameKP} ({kp.householdCount || 'Hộ cư dân'})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2. Horizontal Scrollable Pill Navigation for 22 Khu Phố */}
      <div className="relative mb-6 flex items-center gap-1 bg-white p-2 rounded border border-slate-200 shadow-sm">
        <button
          onClick={() => handleScrollPills('left')}
          className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 cursor-pointer border border-slate-300"
          title="Cuộn sang trái"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex items-center gap-2 overflow-x-auto scrollbar-none scroll-smooth py-1 px-1 w-full"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {KHU_PHO_DIRECTORY.map((kp) => {
            const isActive = kp.kpNumber === selectedKpNumber;
            return (
              <button
                key={kp.kpNumber}
                onClick={() => setSelectedKpNumber(kp.kpNumber)}
                className={`px-3.5 py-1.5 rounded text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-[#004282] text-white border-[#004282] shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-100 hover:text-[#004282] border-slate-300'
                }`}
              >
                {kp.nameKP}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => handleScrollPills('right')}
          className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 cursor-pointer border border-slate-300"
          title="Cuộn sang phải"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Title Header Section */}
      <div className="mb-6 bg-white p-4 rounded border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="border-l-4 border-[#a30000] pl-3">
          <h1 className="text-xl sm:text-2xl font-bold text-[#004282] font-serif tracking-tight">
            Thông tin chi tiết {activeKpData.nameKP}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5 font-sans">
            {activeKpDetail.subtitle}
          </p>
        </div>

        <button
          onClick={() => onSelectTab && onSelectTab('phananh')}
          className="bg-[#004282] hover:bg-blue-900 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded shadow transition flex items-center gap-2 cursor-pointer shrink-0"
        >
          <MessageSquare className="w-4 h-4 text-yellow-300" />
          <span>Phản ánh cho cán bộ {activeKpData.nameKP}</span>
        </button>
      </div>

      {/* 4. Two-Column Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Bản đồ & Thông tin cơ bản (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white p-5 rounded border border-slate-200 shadow-sm space-y-4">
            
            <h2 className="text-base font-bold text-[#004282] font-serif border-b border-slate-200 pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#a30000]" />
              <span>Bản đồ & Thông tin cơ bản</span>
            </h2>

            {/* Map Mode Buttons Toolbar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-100 p-1.5 rounded border border-slate-200 text-[11px] font-bold">
              <button
                onClick={() => setMapMode('google')}
                className={`py-1.5 px-2 rounded transition flex items-center justify-center gap-1 cursor-pointer ${
                  mapMode === 'google' ? 'bg-[#004282] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                <span>Google Maps</span>
              </button>

              <button
                onClick={() => setMapMode('sodo')}
                className={`py-1.5 px-2 rounded transition flex items-center justify-center gap-1 cursor-pointer ${
                  mapMode === 'sodo' ? 'bg-[#004282] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Sơ đồ 22 KP</span>
              </button>

              <button
                onClick={() => setMapMode('chedo')}
                className={`py-1.5 px-2 rounded transition flex items-center justify-center gap-1 cursor-pointer ${
                  mapMode === 'chedo' ? 'bg-[#004282] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Chế độ Bản đồ</span>
              </button>

              <button
                onClick={() => setMapMode('diachinh')}
                className={`py-1.5 px-2 rounded transition flex items-center justify-center gap-1 cursor-pointer ${
                  mapMode === 'diachinh' ? 'bg-[#004282] text-white shadow-xs' : 'text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Địa chính</span>
              </button>
            </div>

            {/* Map Canvas / Embed Frame */}
            <div className="relative w-full h-72 rounded overflow-hidden border border-slate-300 bg-slate-100 shadow-inner group">
              <iframe
                title={`Bản đồ ${activeKpData.nameKP}`}
                width="100%"
                height="100%"
                frameBorder="0"
                src={`https://maps.google.com/maps?q=${activeKpDetail.mapCoords.lat},${activeKpDetail.mapCoords.lng}&z=15&output=embed`}
                className="w-full h-full filter saturate-[0.9]"
              />

              {/* Floating Top Bar overlay on map */}
              <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded shadow border border-slate-300 text-[11px] font-bold text-[#004282] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                <span>{activeKpData.nameKP} - Phường Tân Mỹ</span>
              </div>

              {/* Bottom External Link Button on map */}
              <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center text-[10px]">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeKpDetail.mapCoords.lat},${activeKpDetail.mapCoords.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/90 hover:bg-white text-[#004282] font-bold px-2.5 py-1 rounded shadow border border-slate-300 flex items-center gap-1 hover:underline transition"
                >
                  <span>Mở trực tiếp trên Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <span className="bg-slate-900/80 text-white px-2 py-0.5 rounded font-mono text-[9px] backdrop-blur-xs">
                  TP.HCM
                </span>
              </div>
            </div>

            {/* 2 Metric Stat Cards */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              {/* Card 1: Area */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-blue-100 border border-blue-200 text-[#004282] flex items-center justify-center shrink-0">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    DIỆN TÍCH:
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-serif">
                    {activeKpData.areaHa || "15.0 ha"}
                  </div>
                </div>
              </div>

              {/* Card 2: Density */}
              <div className="bg-slate-50 p-3 rounded border border-slate-200 flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-blue-100 border border-blue-200 text-[#004282] flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    MẬT ĐỘ DÂN SỐ:
                  </div>
                  <div className="text-sm font-bold text-slate-900 font-serif">
                    {activeKpDetail.density}
                  </div>
                </div>
              </div>
            </div>

            {/* Quy mô quản lý Callout Box */}
            <div className="bg-slate-50 p-3.5 rounded border-l-4 border-[#004282] border-slate-200 space-y-2 text-xs text-slate-700 font-sans leading-relaxed">
              <div className="font-bold text-[#004282] text-xs flex items-center gap-1.5 font-serif">
                <span>📌 Quy mô quản lý {activeKpData.nameKP}:</span>
              </div>
              <p className="font-semibold text-slate-900">
                • Dân số thực tế: ~{activeKpDetail.populationEst} ({activeKpData.householdCount || '1.200 hộ gia đình'}, các tổ dân phố tự quản).
              </p>
              <p className="text-slate-600 leading-relaxed pt-1">
                {activeKpDetail.description}
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: Cán bộ phụ trách & Địa điểm quan trọng (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-white p-5 rounded border border-slate-200 shadow-sm space-y-5">
            
            <h2 className="text-base font-bold text-[#004282] font-serif border-b border-slate-200 pb-2 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#a30000]" />
              <span>Cán bộ phụ trách & Địa điểm quan trọng</span>
            </h2>

            {/* Subsection 1: Cán bộ phụ trách địa bàn */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-[#a30000] uppercase tracking-wider font-serif flex items-center gap-1.5">
                <span>• CÁN BỘ PHỤ TRÁCH ĐỊA BÀN ({cadreCount})</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                
                {/* 1. Trưởng Ban CTMT */}
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3 hover:border-[#004282] transition">
                  <div className="space-y-1.5">
                    <span className="bg-[#004282] text-white text-[10px] font-bold px-2.5 py-0.5 rounded inline-block">
                      Trưởng Ban CTMT khu phố
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 font-serif pt-1">
                      {activeKpData.frontLeader.name} {activeKpData.frontLeader.birthYear && <span className="text-slate-500 font-normal text-xs">({activeKpData.frontLeader.birthYear})</span>}
                    </h4>
                    {activeKpData.frontLeader.address && (
                      <div className="text-[11px] text-slate-600 flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{activeKpData.frontLeader.address}</span>
                      </div>
                    )}
                  </div>

                  <a
                    href={`tel:${activeKpData.frontLeader.phone}`}
                    className="w-full py-1.5 px-3 bg-white border border-slate-300 text-[#004282] hover:bg-[#004282] hover:text-white rounded text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Liên hệ: {activeKpData.frontLeader.phone}</span>
                  </a>
                </div>

                {/* 2. Chi hội trưởng Cựu chiến binh */}
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3 hover:border-[#004282] transition">
                  <div className="space-y-1.5">
                    <span className="bg-[#004282] text-white text-[10px] font-bold px-2.5 py-0.5 rounded inline-block">
                      Chi hội trưởng Cựu chiến binh
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 font-serif pt-1">
                      {activeKpData.ccbLeader.name} {activeKpData.ccbLeader.birthYear && <span className="text-slate-500 font-normal text-xs">({activeKpData.ccbLeader.birthYear})</span>}
                    </h4>
                    {activeKpData.ccbLeader.address && (
                      <div className="text-[11px] text-slate-600 flex items-start gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{activeKpData.ccbLeader.address}</span>
                      </div>
                    )}
                  </div>

                  <a
                    href={`tel:${activeKpData.ccbLeader.phone}`}
                    className="w-full py-1.5 px-3 bg-white border border-slate-300 text-[#004282] hover:bg-[#004282] hover:text-white rounded text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Liên hệ: {activeKpData.ccbLeader.phone}</span>
                  </a>
                </div>

                {/* 3. Chi hội trưởng Phụ nữ */}
                <div className="p-3.5 rounded border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3 hover:border-[#004282] transition">
                  <div className="space-y-1.5">
                    <span className="bg-[#004282] text-white text-[10px] font-bold px-2.5 py-0.5 rounded inline-block">
                      Chi hội trưởng Phụ nữ
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 font-serif pt-1">
                      {activeKpData.womenLeader.name} {activeKpData.womenLeader.birthYear && <span className="text-slate-500 font-normal text-xs">({activeKpData.womenLeader.birthYear})</span>}
                    </h4>
                  </div>

                  <a
                    href={`tel:${activeKpData.womenLeader.phone}`}
                    className="w-full py-1.5 px-3 bg-white border border-slate-300 text-[#004282] hover:bg-[#004282] hover:text-white rounded text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Liên hệ: {activeKpData.womenLeader.phone}</span>
                  </a>
                </div>

                {/* 4. Bí thư Chi đoàn Thanh niên (if present) */}
                {activeKpData.youthLeader ? (
                  <div className="p-3.5 rounded border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-3 hover:border-[#004282] transition">
                    <div className="space-y-1.5">
                      <span className="bg-[#004282] text-white text-[10px] font-bold px-2.5 py-0.5 rounded inline-block">
                        Bí thư Chi đoàn Thanh niên
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 font-serif pt-1">
                        {activeKpData.youthLeader.name} {activeKpData.youthLeader.birthYear && <span className="text-slate-500 font-normal text-xs">({activeKpData.youthLeader.birthYear})</span>}
                      </h4>
                      {activeKpData.youthLeader.address && (
                        <div className="text-[11px] text-slate-600 flex items-start gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                          <span>{activeKpData.youthLeader.address}</span>
                        </div>
                      )}
                    </div>

                    <a
                      href={`tel:${activeKpData.youthLeader.phone}`}
                      className="w-full py-1.5 px-3 bg-white border border-slate-300 text-[#004282] hover:bg-[#004282] hover:text-white rounded text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-2xs cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Liên hệ: {activeKpData.youthLeader.phone}</span>
                    </a>
                  </div>
                ) : (
                  <div className="p-3.5 rounded border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-500 italic text-xs">
                    Chi đoàn sinh hoạt liên khu phố
                  </div>
                )}

              </div>
            </div>

            {/* Subsection 2: Địa điểm quan trọng */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold text-[#a30000] uppercase tracking-wider font-serif">
                • ĐỊA ĐIỂM QUAN TRỌNG TRÊN ĐỊA BÀN
              </h3>

              <div className="space-y-2.5">
                {activeKpDetail.keyPlaces.map((place, idx) => (
                  <div 
                    key={idx} 
                    className="p-3 rounded border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-slate-300 transition flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded bg-white border border-slate-200 text-[#004282] flex items-center justify-center shrink-0">
                      {place.type === 'ubnd' && <Building2 className="w-4 h-4 text-[#004282]" />}
                      {place.type === 'school' && <GraduationCap className="w-4 h-4 text-[#a30000]" />}
                      {place.type === 'office' && <Building className="w-4 h-4 text-slate-700" />}
                      {place.type === 'hospital' && <Info className="w-4 h-4 text-emerald-700" />}
                      {place.type === 'mall' && <Building2 className="w-4 h-4 text-indigo-700" />}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 font-serif truncate">
                        {place.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 truncate mt-0.5">
                        {place.address}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
