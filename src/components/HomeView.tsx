import React, { useState } from 'react';
import { TabType, NewsArticle } from '../types';
import { WARD_INFO, NEWS_ARTICLES } from '../data/wardData';
import { Phone, ExternalLink, Calendar, ChevronRight, FileText, Send, ShieldAlert, Info, BellRing, Sparkles, PhoneCall, Clock } from 'lucide-react';

interface HomeViewProps {
  onSelectTab: (tab: TabType) => void;
  searchQuery: string;
}

export const HomeView: React.FC<HomeViewProps> = ({ onSelectTab, searchQuery }) => {
  const [selectedNews, setSelectedNews] = useState<NewsArticle | null>(null);

  const filteredNews = NEWS_ARTICLES.filter(news => 
    searchQuery === '' || 
    news.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    news.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const featuredNews = filteredNews.find(n => n.isFeatured) || filteredNews[0];
  const remainingNews = filteredNews.filter(n => n.id !== featuredNews?.id);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Left Content Area */}
        <div className="flex-1 min-w-0 space-y-6">
          
          {/* Public Administrative Service Center Grid */}
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-4 border-[#a30000] font-serif flex items-center justify-between">
              <span>Trang thông tin điều hành & Phục vụ nhân dân Phường Tân Mỹ</span>
              <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
            </div>

            <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="https://dichvucong.bocongan.gov.vn/?home=1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-50 hover:bg-[#004282] hover:text-white border border-slate-300 rounded p-4 text-center transition group shadow-sm cursor-pointer block"
              >
                <FileText className="w-7 h-7 text-[#004282] group-hover:text-yellow-300 mx-auto mb-2 transition" />
                <div className="font-bold text-xs sm:text-sm uppercase text-[#004282] group-hover:text-white font-serif">
                  Dịch vụ công
                </div>
                <div className="text-[11px] text-slate-500 group-hover:text-slate-200 mt-1 font-sans">
                  Cổng Dịch vụ công Bộ Công an
                </div>
              </a>

              <button
                onClick={() => onSelectTab('bando')}
                className="bg-slate-50 hover:bg-[#004282] hover:text-white border border-slate-300 rounded p-4 text-center transition group shadow-sm cursor-pointer"
              >
                <BellRing className="w-7 h-7 text-[#004282] group-hover:text-yellow-300 mx-auto mb-2 transition" />
                <div className="font-bold text-xs sm:text-sm uppercase text-[#004282] group-hover:text-white font-serif">
                  Bản đồ địa giới hành chính
                </div>
                <div className="text-[11px] text-slate-500 group-hover:text-slate-200 mt-1 font-sans">
                  Tra cứu ranh giới & quy mô khu dân cư
                </div>
              </button>

              <button
                onClick={() => onSelectTab('phananh')}
                className="bg-slate-50 hover:bg-[#a30000] hover:text-white border border-slate-300 rounded p-4 text-center transition group shadow-sm cursor-pointer"
              >
                <Send className="w-7 h-7 text-[#a30000] group-hover:text-yellow-300 mx-auto mb-2 transition" />
                <div className="font-bold text-xs sm:text-sm uppercase text-[#a30000] group-hover:text-white font-serif">
                  Phản ánh kiến nghị
                </div>
                <div className="text-[11px] text-slate-500 group-hover:text-slate-200 mt-1 font-sans">
                  Gửi & theo dõi kết quả xử lý
                </div>
              </button>
            </div>
          </div>

          {/* Featured News & Events */}
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-4 border-[#a30000] font-serif">
              Tin tức nổi bật & Sự kiện địa phương
            </div>

            <div className="p-4">
              {featuredNews && (
                <div className="flex flex-col md:flex-row gap-4 pb-4 mb-4 border-b border-dashed border-slate-300">
                  <div className="w-full md:w-5/12 h-44 bg-slate-200 rounded overflow-hidden relative border border-slate-300 shrink-0">
                    <img 
                      src={featuredNews.imageUrl || "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80"} 
                      alt={featuredNews.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-[#a30000] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      Mới nhất
                    </div>
                  </div>

                  <div className="w-full md:w-7/12 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#a30000] font-serif leading-snug hover:underline cursor-pointer" onClick={() => setSelectedNews(featuredNews)}>
                        {featuredNews.title}
                      </h3>
                      <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 my-1.5 font-sans">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Cập nhật: {featuredNews.date}</span>
                        <span>•</span>
                        <span className="text-[#004282] font-semibold">{featuredNews.category}</span>
                        {featuredNews.sourceName && (
                          <>
                            <span>•</span>
                            <a
                              href={featuredNews.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-red-50 text-[#a30000] hover:underline border border-red-200 px-2 py-0.5 rounded text-[11px] font-bold flex items-center gap-1"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span>Nguồn: {featuredNews.sourceName}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 text-justify line-clamp-3 leading-relaxed font-sans">
                        {featuredNews.summary}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        onClick={() => setSelectedNews(featuredNews)}
                        className="text-xs text-[#004282] font-bold hover:text-red-700 flex items-center gap-1 font-sans cursor-pointer"
                      >
                        <span>Xem chi tiết nội dung</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      {featuredNews.sourceUrl && (
                        <a
                          href={featuredNews.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#a30000] hover:underline font-bold flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>Xem bài viết gốc</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* News List */}
              <ul className="divide-y divide-slate-100 text-xs sm:text-sm font-sans space-y-1">
                {remainingNews.map((news) => (
                  <li key={news.id} className="py-2.5 flex items-start gap-2 group cursor-pointer" onClick={() => setSelectedNews(news)}>
                    <span className="text-[#a30000] font-bold text-sm shrink-0">✦</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <a className="text-slate-800 font-semibold group-hover:text-[#004282] group-hover:underline transition line-clamp-2">
                          {news.title}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5 font-sans">
                        <span>Cập nhật: {news.date}</span>
                        {news.sourceName && (
                          <>
                            <span>•</span>
                            <span className="text-[#a30000] font-bold bg-red-50 border border-red-100 px-1.5 py-0.2 rounded">
                              {news.sourceName}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>



        </div>

        {/* Right Sidebar */}
        <div className="w-full lg:w-80 shrink-0 space-y-5">
          
          {/* Hotline Box */}
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#004282] text-white py-2.5 px-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide border-l-4 border-[#a30000] font-serif flex items-center justify-between">
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-yellow-300" />
                <span>Đường dây nóng</span>
              </div>
              <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-sans uppercase font-extrabold tracking-wider">
                Bộ phận 1 cửa
              </span>
            </div>
            <div className="p-3.5 bg-gradient-to-b from-red-50/50 to-white">
              {/* Call Card */}
              <a
                href={`tel:${WARD_INFO.oneStopHotline.replace(/\./g, '')}`}
                className="group block bg-gradient-to-r from-[#a30000] to-[#800000] hover:from-red-700 hover:to-red-900 text-white p-3 rounded-lg shadow-sm text-center transition cursor-pointer"
                title="Nhấn để gọi Bộ phận Một cửa Phường Tân Mỹ"
              >
                <div className="text-[11px] text-red-100 font-sans font-bold tracking-wide mb-0.5 flex items-center justify-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-yellow-300 group-hover:rotate-12 transition transform" />
                  <span>Tổng đài tiếp nhận hồ sơ</span>
                </div>
                <div className="text-2xl font-black text-white tracking-widest font-mono group-hover:scale-105 transition transform">
                  {WARD_INFO.oneStopHotline}
                </div>
                <div className="text-[10px] text-red-200 mt-0.5 font-sans">
                  (Tiếp nhận & giải quyết thủ tục hành chính công dân)
                </div>
              </a>

              {/* Working Hours Header */}
              <div className="mt-3.5 pt-3 border-t border-slate-200/80">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#004282] font-serif mb-2">
                  <Clock className="w-4 h-4 text-[#a30000]" />
                  <span>LỊCH TIẾP CÔNG DÂN & TIẾP NHẬN HỒ SƠ</span>
                </div>

                {/* Structured Time Slots */}
                <div className="space-y-2 text-xs font-sans">
                  {/* Mon - Fri */}
                  <div className="bg-slate-50 border border-slate-200 rounded p-2">
                    <div className="flex items-center justify-between font-bold text-slate-900 pb-1 mb-1 border-b border-slate-200">
                      <span className="flex items-center gap-1 text-[#004282]">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        <span>Thứ Hai – Thứ Sáu</span>
                      </span>
                      <span className="text-[10px] bg-blue-100 text-[#004282] px-1.5 py-0.2 rounded font-bold">
                        Hành chính
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 text-slate-700 pt-0.5">
                      <div className="bg-white px-2 py-1 rounded border border-slate-200 text-center">
                        <span className="text-[10px] text-slate-500 block font-semibold">Sáng</span>
                        <span className="font-extrabold text-slate-900 font-mono text-xs">07:30 – 11:30</span>
                      </div>
                      <div className="bg-white px-2 py-1 rounded border border-slate-200 text-center">
                        <span className="text-[10px] text-slate-500 block font-semibold">Chiều</span>
                        <span className="font-extrabold text-slate-900 font-mono text-xs">13:00 – 17:00</span>
                      </div>
                    </div>
                  </div>

                  {/* Saturday */}
                  <div className="bg-amber-50/80 border border-amber-200/80 rounded p-2">
                    <div className="flex items-center justify-between font-bold text-amber-900 pb-1 mb-1 border-b border-amber-200/60">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-600" />
                        <span>Thứ Bảy</span>
                      </span>
                      <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-bold">
                        Sáng
                      </span>
                    </div>
                    <div className="bg-white px-2.5 py-1 rounded border border-amber-200/60 flex items-center justify-between">
                      <span className="text-[11px] text-slate-600 font-semibold">Buổi Sáng:</span>
                      <span className="font-extrabold text-amber-900 font-mono text-xs">07:30 – 11:30</span>
                    </div>
                  </div>

                  {/* Sunday Note */}
                  <div className="text-[11px] text-slate-500 text-center py-1 bg-slate-100/80 rounded border border-slate-200/60 italic">
                    Chủ Nhật & Ngày Lễ: Nghỉ theo quy định
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Information & Propaganda Widget */}
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
            <div className="bg-[#004282] text-white py-2 px-3 text-xs sm:text-sm font-bold uppercase tracking-wide border-l-4 border-[#a30000] font-serif flex items-center gap-2">
              <Info className="w-4 h-4 text-yellow-300" />
              <span>Thông tin tuyên truyền</span>
            </div>
            <div className="p-3">
              <ul className="divide-y divide-slate-100 text-xs font-sans space-y-1">
                <li className="py-2">
                  <a
                    href="https://vneid.gov.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#004282] font-semibold hover:text-[#a30000] hover:underline flex items-start justify-between gap-1.5 group"
                    title="Mở Cổng Định danh điện tử VNeID (Bộ Công an)"
                  >
                    <span>• Hướng dẫn tích hợp tài khoản định danh VNeID Mức 2</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#a30000] shrink-0 mt-0.5" />
                  </a>
                </li>
                <li className="py-2">
                  <a
                    href="https://pccc.bocongan.gov.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#004282] font-semibold hover:text-[#a30000] hover:underline flex items-start justify-between gap-1.5 group"
                    title="Mở Cổng Cảnh sát PCCC & CNCH (Bộ Công an)"
                  >
                    <span>• Cẩm nang an toàn phòng cháy chữa cháy khu dân cư</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#a30000] shrink-0 mt-0.5" />
                  </a>
                </li>
                <li className="py-2">
                  <a
                    href="https://hochiminh.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#004282] font-semibold hover:text-[#a30000] hover:underline flex items-start justify-between gap-1.5 group"
                    title="Mở Trang thông tin Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh"
                  >
                    <span>• Học tập và làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#a30000] shrink-0 mt-0.5" />
                  </a>
                </li>
                <li className="py-2">
                  <a
                    href="https://dichvucong.hochiminhcity.gov.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#004282] font-semibold hover:text-[#a30000] hover:underline flex items-start justify-between gap-1.5 group"
                    title="Mở Khảo sát sự hài lòng trên Cổng Dịch vụ công TP. Hồ Chí Minh"
                  >
                    <span>• Khảo sát mức độ hài lòng của người dân đối với UBND Phường</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#a30000] shrink-0 mt-0.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Facebook Official Page Button */}
          <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden p-4">
            <div className="text-xs font-bold text-[#004282] uppercase font-serif mb-1">
              Kênh tương tác trực tuyến
            </div>
            <p className="text-xs text-slate-600 mb-3 font-sans">
              Cập nhật nhanh chóng thông báo khẩn, lịch tiêm chủng, cải cách hành chính qua Fanpage chính thức:
            </p>
            <a
              href={WARD_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#1877f2] hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-3 rounded shadow transition flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>FACEBOOK PHƯỜNG TÂN MỸ</span>
            </a>
          </div>

          {/* Emergency Contacts */}
          <div className="bg-slate-900 text-white rounded border border-slate-800 shadow-sm overflow-hidden">
            <div className="bg-[#a30000] text-white py-2 px-3 text-xs sm:text-sm font-bold uppercase tracking-wide border-b border-yellow-400/40 font-serif flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-yellow-300" />
              <span>Số điện thoại Khẩn cấp</span>
            </div>
            <div className="p-3 text-xs space-y-2 font-sans">
              {WARD_INFO.emergencyContacts.map((contact, idx) => (
                <div key={idx} className="flex justify-between items-center py-1 border-b border-slate-800 last:border-none">
                  <span className="text-slate-300">{contact.name}:</span>
                  <span className="font-bold text-yellow-300 font-mono">{contact.phone}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedNews(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 text-xl font-bold p-1"
            >
              ✕
            </button>
            
            <div className="text-xs font-bold text-[#a30000] uppercase font-serif mb-1">
              {selectedNews.category} • {selectedNews.date}
            </div>
            <h2 className="text-xl font-bold text-[#004282] font-serif leading-snug mb-3">
              {selectedNews.title}
            </h2>
            <div className="text-xs text-slate-500 mb-4 pb-2 border-b border-slate-200 flex items-center justify-between flex-wrap gap-2">
              <span>Tác giả / Đơn vị: <strong>{selectedNews.author}</strong></span>
              {selectedNews.sourceName && (
                <span className="text-[#a30000] font-bold bg-red-50 border border-red-200 px-2 py-0.5 rounded text-[11px]">
                  Nguồn báo: {selectedNews.sourceName}
                </span>
              )}
            </div>

            {selectedNews.imageUrl && (
              <div className="mb-4 h-56 rounded overflow-hidden border border-slate-200">
                <img 
                  src={selectedNews.imageUrl} 
                  alt={selectedNews.title} 
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-3 text-sm text-slate-700 leading-relaxed font-sans">
              <p className="font-semibold text-slate-900 bg-slate-50 p-3 rounded border-l-4 border-[#004282]">
                {selectedNews.summary}
              </p>
              <p>{selectedNews.content || selectedNews.summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
              {selectedNews.sourceUrl ? (
                <a
                  href={selectedNews.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#a30000] hover:bg-red-800 text-white text-xs font-bold px-4 py-2.5 rounded transition flex items-center gap-2 shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Đọc bài viết gốc trên {selectedNews.sourceName || 'trang tin chính thống'}</span>
                </a>
              ) : <div />}

              <button
                onClick={() => setSelectedNews(null)}
                className="bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded hover:bg-slate-300 transition"
              >
                Đóng cửa sổ
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
