import React from 'react';
import { WARD_INFO } from '../data/wardData';
import { ShieldCheck, MapPin, Phone, Mail, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#002b56] text-white border-t-4 border-[#a30000] pt-8 pb-6 px-4 font-sans text-xs sm:text-sm mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Main Agency Information */}
        <div className="md:col-span-8 space-y-2.5">
          <h4 className="text-sm sm:text-base font-bold text-[#ffcc00] font-serif uppercase tracking-wide flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-yellow-400" />
            <span>{WARD_INFO.fullName}</span>
          </h4>

          <p className="flex items-start gap-2 text-slate-200">
            <MapPin className="w-4 h-4 text-yellow-300 shrink-0 mt-0.5" />
            <span><strong>Địa chỉ trụ sở hành chính:</strong> {WARD_INFO.address}</span>
          </p>

          <p className="flex items-center gap-2 text-slate-200">
            <Phone className="w-4 h-4 text-yellow-300 shrink-0" />
            <span><strong>Điện thoại:</strong> {WARD_INFO.phone} — <strong>Hotline một cửa:</strong> {WARD_INFO.oneStopHotline}</span>
          </p>

          <p className="flex items-center gap-2 text-slate-200">
            <Mail className="w-4 h-4 text-yellow-300 shrink-0" />
            <span><strong>Email công vụ:</strong> {WARD_INFO.email}</span>
          </p>

          <p className="text-slate-300 pt-1 text-xs">
            <strong>Chịu trách nhiệm nội dung:</strong> Ban Biên tập Trang thông tin điện tử Phường Tân Mỹ, TP. Hồ Chí Minh.
          </p>
        </div>

        {/* Quick Government Portal Links */}
        <div className="md:col-span-4 space-y-2 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 text-xs">
          <h5 className="font-bold text-yellow-300 uppercase font-serif mb-2">Liên kết Cổng Thông Tin</h5>
          <ul className="space-y-1.5 text-slate-200">
            <li><a href="https://hochiminhcity.gov.vn" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition">• Cổng thông tin điện tử TP. Hồ Chí Minh</a></li>
            <li><a href="https://dichvucong.gov.vn" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition">• Cổng Dịch vụ công Quốc gia</a></li>
            <li><a href="https://dichvucong.bocongan.gov.vn/?home=1" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition">• Cổng Dịch vụ công Bộ Công an</a></li>
            <li><a href="https://vneid.gov.vn" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition">• Trang thông tin Định danh điện tử VNeID</a></li>
            <li><a href={WARD_INFO.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300 transition text-blue-200 font-bold">• Fanpage Facebook Phường Tân Mỹ</a></li>
          </ul>
        </div>

      </div>

      {/* Copyright Notice */}
      <div className="max-w-7xl mx-auto text-center mt-8 pt-4 border-t border-white/10 text-slate-400 text-[11px]">
        Bản quyền thuộc về Ủy ban nhân dân Phường Tân Mỹ, Thành phố Hồ Chí Minh © 2026. Tất cả các quyền được bảo lưu.
      </div>
    </footer>
  );
};
