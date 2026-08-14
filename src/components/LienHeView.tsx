import React, { useState } from 'react';
import { WARD_INFO } from '../data/wardData';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck } from 'lucide-react';

export const LienHeView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm">
        Thông tin liên hệ & Giờ làm việc UBND Phường Tân Mỹ
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Contact Details Card */}
        <div className="bg-white p-6 rounded border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-[#004282] font-serif pb-2 border-b border-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#a30000]" />
            <span>ỦY BAN NHÂN DÂN PHƯỜNG TÂN MỸ</span>
          </h3>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#004282] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900">Địa chỉ trụ sở hành chính:</strong>
                <span>{WARD_INFO.address}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#004282] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900">Điện thoại bộ phận Một cửa:</strong>
                <span className="font-bold text-[#a30000] font-mono text-base">{WARD_INFO.phone}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#004282] shrink-0 mt-0.5" />
              <div>
                <strong className="block text-slate-900">Hộp thư điện tử công vụ:</strong>
                <span>{WARD_INFO.email}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#004282] shrink-0 mt-0.5" />
              <div className="w-full">
                <strong className="block text-slate-900 mb-2">Thời gian tiếp công dân & nhận hồ sơ:</strong>
                <div className="space-y-1.5 text-xs font-sans">
                  <div className="bg-slate-50 p-2.5 rounded border border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[#004282]">Thứ 2 – Thứ 6:</span>
                    <div className="flex items-center gap-2 font-mono font-bold text-slate-800">
                      <span>Sáng: 07:30 – 11:30</span>
                      <span>|</span>
                      <span>Chiều: 13:00 – 17:00</span>
                    </div>
                  </div>
                  <div className="bg-amber-50/80 p-2.5 rounded border border-amber-200/80 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-amber-900">Thứ 7 (Bộ phận Một cửa):</span>
                    <span className="font-mono font-bold text-amber-900">Sáng: 07:30 – 11:30</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Send Direct Message Form */}
        <div className="bg-white p-6 rounded border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-[#004282] font-serif mb-3 pb-2 border-b border-slate-100">
            Gửi thông tin liên hệ công tác
          </h3>

          {submitted ? (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded border border-emerald-300 text-xs font-semibold">
              Cảm ơn Ông/Bà đã gửi thông tin liên hệ. Văn phòng UBND Phường Tân Mỹ sẽ xử lý và phản hồi tới hòm thư cá nhân của Ông/Bà.
            </div>
          ) : (
            <form onSubmit={handleSend} className="space-y-3 text-xs font-sans">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Họ và tên *</label>
                <input required type="text" placeholder="Nguyễn Văn A" className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]" />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Email / SĐT *</label>
                <input required type="text" placeholder="nguyenvana@gmail.com" className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]" />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Nội dung liên hệ *</label>
                <textarea required rows={4} placeholder="Nhập nội dung câu hỏi hoặc liên hệ..." className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]" />
              </div>

              <button
                type="submit"
                className="w-full bg-[#004282] hover:bg-blue-900 text-white font-bold py-2.5 px-4 rounded shadow transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 text-yellow-300" />
                <span>GỬI THÔNG TIN</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
