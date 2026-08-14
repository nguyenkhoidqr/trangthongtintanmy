import React from 'react';
import { WARD_INFO, STATISTICAL_METRICS, EDUCATIONAL_INSTITUTIONS, HEALTHCARE_FACILITIES } from '../data/wardData';
import { Building, GraduationCap, Stethoscope, MapPin, Landmark, Award } from 'lucide-react';

export const GioiThieuView: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      {/* Title Block */}
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm">
        Tổng quan dữ liệu hành chính Phường Tân Mỹ 2026
      </div>

      {/* 4 Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {STATISTICAL_METRICS.map((metric, idx) => (
          <div 
            key={idx} 
            className="bg-white border border-slate-200 border-t-4 rounded p-4 text-center shadow-sm"
            style={{ borderTopColor: idx === 0 ? '#004282' : idx === 1 ? '#a30000' : idx === 2 ? '#eab308' : '#16a34a' }}
          >
            <h5 className="text-xs uppercase text-slate-500 font-bold mb-1 tracking-wide">{metric.title}</h5>
            <p className="text-2xl font-bold text-slate-900 font-serif">{metric.value}</p>
            {metric.note && <p className="text-[11px] text-slate-500 mt-1 font-sans">{metric.note}</p>}
          </div>
        ))}
      </div>

      {/* History & Administrative Organization Info Card */}
      <div className="bg-white rounded border border-slate-200 p-6 mb-6 shadow-sm">
        <h3 className="text-lg font-bold text-[#004282] font-serif mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-[#a30000]" />
          <span>Vị trí địa lý & Lịch sử hình thành địa giới hành chính</span>
        </h3>

        <div className="space-y-3 text-sm text-slate-700 leading-relaxed text-justify">
          <p>
            Phường Tân Mỹ (P.Tân Mỹ) là đơn vị hành chính thuộc Thành phố Hồ Chí Minh, được thành lập trên cơ sở sáp nhập toàn bộ phường Tân Phú và một phần phường Phú Mỹ cũ, chính thức đi vào hoạt động từ tháng 7/2025. Phường sở hữu vị trí chiến lược tiếp giáp khu đô thị Phú Mỹ Hưng, sông Ông Lớn và trục giao thông đại lộ Nguyễn Văn Linh, Nguyễn Thị Thập, Huỳnh Tấn Phát.
          </p>
          <p>
            Với diện tích tự nhiên 6,45 km² và quy mô dân số 68.124 người trên 22 khu phố, mật độ dân số 10.562 người/km², Phường Tân Mỹ tập trung tinh gọn bộ máy hành chính, triển khai các trụ sở làm việc chuyên trách:
            <br />• <strong>Trụ sở Đảng ủy - HĐND - UBND - Mặt trận Tổ quốc Phường:</strong> Số 7 đường Tân Phú, Phường Tân Mỹ, TP.HCM.
            <br />• <strong>Trung tâm Phục vụ Hành chính công Phường:</strong> Số 4 Đường số 4, Phường Tân Mỹ, TP.HCM.
            <br />• <strong>Trụ sở Công an Phường:</strong> Số 39A Đường số 8, Phường Tân Mỹ, TP.HCM.
          </p>
          <p>
            Với phương châm <em>"Chính quyền phục vụ - Lấy sự hài lòng của công dân làm thước đo"</em>, UBND Phường Tân Mỹ đẩy mạnh số hóa 100% dữ liệu hộ tịch, ứng dụng chữ ký số công vụ và triển khai dịch vụ công trực tuyến toàn trình cho cư dân.
          </p>
        </div>
      </div>

      {/* Grid: Economy & Education */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        
        {/* Economic & Commercial Hubs */}
        <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
          <h4 className="text-base font-bold text-[#004282] font-serif mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Building className="w-5 h-5 text-[#004282]" />
            <span>Đơn vị chủ lực kinh tế & Thương mại dịch vụ</span>
          </h4>
          <p className="text-xs text-slate-600 mb-3">
            Phường Tân Mỹ sở hữu hạ tầng dịch vụ thương mại sầm uất với nhiều thương hiệu, chợ truyền thống và trung tâm y tế hàng đầu:
          </p>
          <ul className="space-y-2 text-xs font-semibold text-slate-800">
            <li className="p-2 bg-slate-50 rounded border border-slate-200 flex items-start gap-2">
              <span className="text-red-700 font-bold">•</span>
              <div>
                <span className="text-[#004282] font-bold">Chợ Tân Mỹ:</span> Trung tâm thương mại bán lẻ lâu đời, ứng dụng mô hình Chợ Số thanh toán không dùng tiền mặt QR Code 100%.
              </div>
            </li>
            <li className="p-2 bg-slate-50 rounded border border-slate-200 flex items-start gap-2">
              <span className="text-red-700 font-bold">•</span>
              <div>
                <span className="text-[#004282] font-bold">Tổ hợp Thương mại Crescent Mall & SC VivoCity (Khu vực lân cận):</span> Kết nối chuỗi siêu thị, khu vui chơi, văn phòng cao cấp.
              </div>
            </li>
            <li className="p-2 bg-slate-50 rounded border border-slate-200 flex items-start gap-2">
              <span className="text-red-700 font-bold">•</span>
              <div>
                <span className="text-[#004282] font-bold">Khu phố Thương mại Nguyễn Thị Thập:</span> Chuỗi cửa hàng bán lẻ, ngân hàng, văn phòng doanh nghiệp công nghệ & tài chính.
              </div>
            </li>
          </ul>
        </div>

        {/* Education Network */}
        <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
          <h4 className="text-base font-bold text-[#a30000] font-serif mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#a30000]" />
            <span>Mạng lưới Giáo dục trên địa bàn Phường</span>
          </h4>
          <p className="text-xs text-slate-600 mb-3">
            Hệ thống giáo dục hoàn chỉnh từ cấp Mầm non đến Đại học chất lượng cao:
          </p>
          <div className="space-y-2 text-xs">
            {EDUCATIONAL_INSTITUTIONS.map((school, i) => (
              <div key={i} className="p-2.5 bg-red-50/40 rounded border border-red-100 flex justify-between items-center">
                <div>
                  <div className="font-bold text-[#a30000]">{school.name}</div>
                  <div className="text-slate-500 text-[11px]">{school.address}</div>
                </div>
                <span className="bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded shrink-0">
                  {school.type}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Healthcare Facilities */}
      <div className="bg-white rounded border border-slate-200 p-5 shadow-sm">
        <h4 className="text-base font-bold text-emerald-800 font-serif mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-emerald-700" />
          <span>Hệ thống Y tế & Chăm sóc sức khỏe cộng đồng</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HEALTHCARE_FACILITIES.map((facility, idx) => (
            <div key={idx} className="p-3 bg-emerald-50/50 rounded border border-emerald-200">
              <h5 className="font-bold text-emerald-900 text-sm">{facility.name}</h5>
              <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                <span>{facility.address}</span>
              </p>
              <p className="text-[11px] text-emerald-800 font-medium mt-1">
                ✦ {facility.role}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
