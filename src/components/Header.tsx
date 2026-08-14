import React, { useState, useEffect } from 'react';
import { TabType } from '../types';
import { WARD_INFO } from '../data/wardData';
import { Menu, X, ChevronDown, PhoneCall, ShieldCheck, MapPin, Search } from 'lucide-react';

interface HeaderProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  searchQuery,
  setSearchQuery,
}) => {
  const [currentDateStr, setCurrentDateStr] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [noticeModalTitle, setNoticeModalTitle] = useState<string | null>(null);

  useEffect(() => {
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const now = new Date();
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    setCurrentDateStr(`${dayName}, ${date} Tháng ${month}, ${year}`);
  }, []);

  const handleNavClick = (tab: TabType) => {
    onSelectTab(tab);
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <header className="w-full bg-white shadow-md z-50 sticky top-0">
      {/* Top Bar with Marquee & Date */}
      <div className="bg-[#a30000] text-white text-xs sm:text-sm font-semibold border-b-2 border-[#ffcc00] py-2 px-3 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-1 overflow-hidden">
        <div className="w-full sm:w-3/4 overflow-hidden whitespace-nowrap relative">
          <div className="animate-marquee inline-block pl-full">
            <span>
              HỆ THỐNG TRANG THÔNG TIN ĐIỆN TỬ CƠ QUAN HÀNH CHÍNH NHÀ NƯỚC • CHÀO MỪNG BẠN ĐẾN VỚI TRANG THÔNG TIN ĐIỆN TỬ PHƯỜNG TÂN MỸ, TP. HỒ CHÍ MINH
            </span>
          </div>
        </div>
        <div className="w-full sm:w-1/4 text-right text-yellow-200 font-sans font-bold text-xs sm:text-sm shrink-0">
          {currentDateStr}
        </div>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#004282] via-[#003366] to-[#002147] text-white py-4 px-4 sm:px-8 border-b border-[#ffcc00] flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          {/* Government Emblem / Logo */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-red-600 via-yellow-500 to-red-800 p-1 flex items-center justify-center shadow-lg border-2 border-yellow-300 shrink-0">
            <div className="w-full h-full rounded-full bg-red-700 flex flex-col items-center justify-center text-center p-1 text-yellow-300 font-bold border border-yellow-400">
              <ShieldCheck className="w-8 h-8 text-yellow-300 mb-0.5" />
              <span className="text-[8px] uppercase tracking-tighter leading-none">VIỆT NAM</span>
            </div>
          </div>

          <div className="text-left">
            <h1 className="text-lg sm:text-2xl font-bold uppercase tracking-wide text-white drop-shadow-md font-serif">
              {WARD_INFO.fullName}
            </h1>
            <p className="text-xs sm:text-sm text-[#ffea00] font-semibold uppercase tracking-wider mt-0.5">
              {WARD_INFO.slogan}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-200 mt-1 flex items-center gap-1 font-sans">
              <MapPin className="w-3.5 h-3.5 text-yellow-300 shrink-0" />
              <span>{WARD_INFO.address}</span>
            </p>
          </div>
        </div>

        {/* Search Bar & OneStop Hotline */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Tìm kiếm thông tin, thủ tục..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 text-white placeholder-slate-300 text-xs sm:text-sm rounded-md py-1.5 pl-3 pr-8 border border-white/30 focus:outline-none focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 transition"
            />
            <Search className="w-4 h-4 text-slate-300 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          <div className="hidden lg:flex items-center gap-2 bg-yellow-500/20 text-yellow-300 px-3 py-1.5 rounded-md border border-yellow-400/40 text-xs font-semibold shrink-0">
            <PhoneCall className="w-4 h-4 text-yellow-400 animate-pulse" />
            <div>
              <div className="text-[10px] uppercase text-slate-200">Một cửa:</div>
              <div className="text-sm font-bold tracking-wider">{WARD_INFO.oneStopHotline}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-[#004282] border-b-4 border-[#ffcc00] relative">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          {/* Mobile Toggle Button */}
          <div className="flex justify-between items-center md:hidden py-2 px-2 text-white">
            <span className="font-bold text-xs uppercase text-yellow-300 flex items-center gap-1">
              MENU ĐIỀU HƯỚNG
            </span>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded bg-blue-900 text-yellow-300 hover:bg-blue-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex flex-wrap items-center font-bold text-xs uppercase tracking-wide text-white">
            <li className={`relative ${currentTab === 'home' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button
                onClick={() => handleNavClick('home')}
                className="py-3 px-3.5 block transition cursor-pointer font-serif"
              >
                Trang chủ
              </button>
            </li>

            {/* Dropdown: Giới thiệu */}
            <li
              className="relative group hover:bg-[#002b56] hover:text-[#ffcc00]"
              onMouseEnter={() => setOpenDropdown('gioithieu')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className="py-3 px-3.5 flex items-center gap-1 transition cursor-pointer font-serif"
              >
                Giới thiệu <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <ul className={`absolute left-0 top-full bg-white text-slate-800 shadow-xl rounded-b min-w-[240px] border-t-2 border-[#004282] z-50 ${openDropdown === 'gioithieu' ? 'block' : 'hidden'}`}>
                <li className="border-b border-slate-100">
                  <button
                    onClick={() => handleNavClick('gioithieu')}
                    className="w-full text-left py-2.5 px-4 text-xs font-sans hover:bg-slate-50 hover:text-[#004282] hover:pl-6 transition cursor-pointer"
                  >
                    • Giới thiệu chung Phường Tân Mỹ
                  </button>
                </li>
                <li className="border-b border-slate-100">
                  <button
                    onClick={() => handleNavClick('bando')}
                    className="w-full text-left py-2.5 px-4 text-xs font-sans hover:bg-slate-50 hover:text-[#004282] hover:pl-6 transition cursor-pointer"
                  >
                    • Bản đồ địa giới hành chính
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => handleNavClick('sodo')}
                    className="w-full text-left py-2.5 px-4 text-xs font-sans hover:bg-slate-50 hover:text-[#004282] hover:pl-6 transition cursor-pointer"
                  >
                    • Sơ đồ cơ cấu tổ chức
                  </button>
                </li>
              </ul>
            </li>

            {/* Dropdown / Direct item: Đảng ủy */}
            <li className="hover:bg-[#002b56] hover:text-[#ffcc00]">
              <button
                onClick={() => handleNavClick('sodo')}
                className="py-3 px-3.5 flex items-center gap-1 transition cursor-pointer font-serif"
              >
                Đảng ủy
              </button>
            </li>

            {/* Dropdown / Direct item: HĐND - UBND */}
            <li className="hover:bg-[#002b56] hover:text-[#ffcc00]">
              <button
                onClick={() => handleNavClick('sodo')}
                className="py-3 px-3.5 flex items-center gap-1 transition cursor-pointer font-serif"
              >
                HĐND - UBND
              </button>
            </li>

            {/* Dropdown / Direct item: MTTQ Việt Nam */}
            <li className="hover:bg-[#002b56] hover:text-[#ffcc00]">
              <button
                onClick={() => handleNavClick('sodo')}
                className="py-3 px-3.5 flex items-center gap-1 transition cursor-pointer font-serif"
              >
                MTTQ Việt Nam
              </button>
            </li>
            <li className={`${currentTab === 'khoikhupho' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button onClick={() => handleNavClick('khoikhupho')} className="py-3 px-3.5 block transition cursor-pointer font-serif">
                KHỐI KHU PHỐ
              </button>
            </li>

            <li className={`${currentTab === 'phananh' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button onClick={() => handleNavClick('phananh')} className="py-3 px-3.5 block transition cursor-pointer font-serif">
                PHẢN ÁNH KIẾN NGHỊ
              </button>
            </li>

            <li className={`${currentTab === 'baocao' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button onClick={() => handleNavClick('baocao')} className="py-3 px-3.5 block transition cursor-pointer font-serif">
                BÁO CÁO CHỈ SỐ
              </button>
            </li>

            <li className={`${currentTab === 'diemdti' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button onClick={() => handleNavClick('diemdti')} className="py-3 px-3.5 block transition cursor-pointer font-serif">
                ĐIỂM DTI
              </button>
            </li>

            <li className={`${currentTab === 'lienhe' ? 'bg-[#002b56] text-[#ffcc00]' : 'hover:bg-[#002b56] hover:text-[#ffcc00]'}`}>
              <button onClick={() => handleNavClick('lienhe')} className="py-3 px-3.5 block transition cursor-pointer font-serif">
                Liên hệ
              </button>
            </li>
          </ul>

          {/* Mobile Drawer Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden bg-[#003366] text-white py-3 px-4 border-t border-blue-800 space-y-2 text-xs uppercase font-bold">
              <button onClick={() => handleNavClick('home')} className="w-full text-left py-2 border-b border-blue-800/60 text-yellow-300">
                • Trang chủ
              </button>
              
              <div>
                <button onClick={() => toggleDropdown('m-gioithieu')} className="w-full flex justify-between items-center py-2 border-b border-blue-800/60 text-white">
                  <span>• Giới thiệu</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {openDropdown === 'm-gioithieu' && (
                  <div className="pl-4 py-1 space-y-1 text-slate-200 capitalize font-normal">
                    <button onClick={() => handleNavClick('gioithieu')} className="w-full text-left py-1 block">Giới thiệu chung Phường Tân Mỹ</button>
                    <button onClick={() => handleNavClick('bando')} className="w-full text-left py-1 block">Bản đồ địa giới hành chính</button>
                    <button onClick={() => handleNavClick('sodo')} className="w-full text-left py-1 block">Sơ đồ cơ cấu tổ chức</button>
                  </div>
                )}
              </div>

              <button onClick={() => handleNavClick('sodo')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Đảng ủy
              </button>
              <button onClick={() => handleNavClick('sodo')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • HĐND - UBND
              </button>
              <button onClick={() => handleNavClick('sodo')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • MTTQ Việt Nam
              </button>

              <button onClick={() => handleNavClick('khoikhupho')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Khối khu phố
              </button>
              <button onClick={() => handleNavClick('phananh')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Phản ánh kiến nghị
              </button>
              <button onClick={() => handleNavClick('baocao')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Báo cáo chỉ số
              </button>
              <button onClick={() => handleNavClick('diemdti')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Điểm DTI
              </button>
              <button onClick={() => handleNavClick('sodo')} className="w-full text-left py-2 border-b border-blue-800/60 text-white">
                • Sơ đồ cơ cấu tổ chức
              </button>
              <button onClick={() => handleNavClick('lienhe')} className="w-full text-left py-2 text-white">
                • Liên hệ công tác
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Updating Notice Modal */}
      {noticeModalTitle && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="bg-[#004282] text-white p-4 border-b-4 border-[#ffcc00] flex justify-between items-center">
              <h3 className="font-bold text-sm sm:text-base font-serif uppercase tracking-wide">
                {noticeModalTitle}
              </h3>
              <button
                onClick={() => setNoticeModalTitle(null)}
                className="text-white hover:text-yellow-300 p-1 rounded-full transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 text-center">
              <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-3 border border-amber-200">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-800 text-base mb-2 font-serif">
                Thông tin đang được cập nhật
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans mb-5">
                Dữ liệu và văn kiện thuộc mục <strong>{noticeModalTitle}</strong> hiện đang được Ban Biên tập Trụ sở Phường Tân Mỹ tổng hợp và cập nhật.
              </p>
              <button
                onClick={() => setNoticeModalTitle(null)}
                className="bg-[#004282] hover:bg-blue-900 text-white text-xs font-bold py-2.5 px-6 rounded shadow transition cursor-pointer"
              >
                Đóng thông báo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
