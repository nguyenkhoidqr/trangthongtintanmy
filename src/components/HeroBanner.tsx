import React from 'react';
import { TabType } from '../types';
import { WARD_INFO } from '../data/wardData';
import { FileText, Award, Users, MapPin, Building2, ChevronRight, Shield } from 'lucide-react';

interface HeroBannerProps {
  onSelectTab: (tab: TabType) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSelectTab }) => {
  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white border-b-4 border-[#004282]">
      {/* Background Hero Banner Image Overlay */}
      <div 
        className="absolute inset-0 opacity-25 bg-cover bg-center mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1600&q=80')`
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="max-w-2xl text-left">
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>Chính quyền số Phường Tân Mỹ 2026</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold uppercase font-serif tracking-tight text-white leading-tight drop-shadow-md">
            TRANG THÔNG TIN ĐIỆN TỬ <br />
            <span className="text-yellow-300">PHƯỜNG TÂN MỸ</span> - TP. HỒ CHÍ MINH
          </h2>

          <p className="mt-3 text-xs sm:text-base text-slate-200 leading-relaxed font-sans">
            Hệ thống thông tin chính thức phục vụ nhân dân, tiếp nhận phản ánh kiến nghị, thông tin chỉ đạo điều hành và minh bạch hóa thông tin hành chính Phường Tân Mỹ.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onSelectTab('sodo')}
              className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded shadow-lg border border-yellow-300 transition flex items-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4 text-yellow-300" />
              <span>SƠ ĐỒ CƠ CẤU TỔ CHỨC</span>
            </button>

            <button
              onClick={() => onSelectTab('phananh')}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 rounded shadow transition flex items-center gap-2 cursor-pointer"
            >
              <span>GỬI PHẢN ÁNH KIẾN NGHỊ</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Ward Highlights Card */}
        <div className="w-full md:w-80 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-5 shadow-2xl shrink-0 text-slate-100">
          <h3 className="text-sm font-bold text-yellow-300 uppercase font-serif border-b border-white/20 pb-2 mb-3 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-yellow-300" />
            <span>Thông số hành chính</span>
          </h3>

          <ul className="space-y-2.5 text-xs font-sans">
            <li className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-slate-300">Diện tích:</span>
              <span className="font-bold text-white">{WARD_INFO.area}</span>
            </li>
            <li className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-slate-300">Dân số (2025):</span>
              <span className="font-bold text-white">{WARD_INFO.population}</span>
            </li>
            <li className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-slate-300">Mật độ:</span>
              <span className="font-bold text-yellow-300">{WARD_INFO.density}</span>
            </li>
            <li className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-slate-300">Mã bưu chính:</span>
              <span className="font-bold text-white">{WARD_INFO.postalCode}</span>
            </li>
            <li className="flex justify-between items-center py-1">
              <span className="text-slate-300">Bộ phận 1 cửa:</span>
              <span className="font-bold text-emerald-300">Thứ 2 - Sáng T7</span>
            </li>
          </ul>

          <button
            onClick={() => onSelectTab('gioithieu')}
            className="w-full mt-4 bg-white/20 hover:bg-white/30 text-white font-semibold text-xs py-2 rounded transition text-center block"
          >
            Xem tổng quan chi tiết →
          </button>
        </div>
      </div>
    </div>
  );
};
