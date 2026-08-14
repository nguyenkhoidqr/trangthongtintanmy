import React, { useState, useEffect } from 'react';
import { FeedbackRecord } from '../types';
import { Send, CheckCircle, Clock, AlertCircle, MessageSquarePlus, RefreshCw, CheckCheck } from 'lucide-react';

export const PhanAnhView: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<FeedbackRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Đô thị - Môi trường');
  const [senderName, setSenderName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [content, setContent] = useState('');

  const fetchFeedbacks = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/feedback');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setFeedbacks(data.data);
      }
    } catch (e) {
      console.error("Error loading feedback:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !senderName || !content) {
      alert("Vui lòng điền đầy đủ Tiêu đề, Họ tên và Nội dung phản ánh!");
      return;
    }

    setSubmitting(true);
    setSubmitSuccess(null);

    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, senderName, phone, address, content }),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitSuccess("Gửi phản ánh kiến nghị thành công! Mã tiếp nhận: " + data.data.id);
        setTitle('');
        setSenderName('');
        setPhone('');
        setAddress('');
        setContent('');
        fetchFeedbacks();
      } else {
        alert(data.error || "Gửi phản ánh thất bại!");
      }
    } catch (err) {
      alert("Không thể gửi phản ánh. Vui lòng kiểm tra kết nối mạng.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm">
        Cổng tiếp nhận Phản ánh Kiến nghị Trực tuyến Phường Tân Mỹ
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Submit Feedback Form */}
        <div className="lg:col-span-5 bg-white p-5 rounded border border-slate-200 shadow-sm h-fit">
          <h3 className="text-base font-bold text-[#a30000] font-serif mb-3 pb-2 border-b border-slate-100 flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5 text-[#a30000]" />
            <span>Gửi phản ánh kiến nghị mới</span>
          </h3>

          {submitSuccess && (
            <div className="mb-4 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs p-3 rounded font-semibold flex items-center gap-2">
              <CheckCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{submitSuccess}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Lĩnh vực phản ánh <span className="text-red-600">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
              >
                <option value="Đô thị - Môi trường">Đô thị - Vệ sinh môi trường</option>
                <option value="An ninh Trật tự">An ninh - Trật tự an toàn xã hội</option>
                <option value="Thủ tục Hành chính">Thủ tục Hành chính - Một cửa</option>
                <option value="Khác">Lĩnh vực khác</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Tiêu đề phản ánh ngắn gọn <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                placeholder="VD: Đề nghị xử lý hệ thống chiếu sáng đường Tân Mỹ"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Họ và tên người gửi <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Nguyễn Văn A"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Số điện thoại
                </label>
                <input
                  type="text"
                  placeholder="090*******"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Địa chỉ khu vực phản ánh
              </label>
              <input
                type="text"
                placeholder="Số nhà, đường, Khu phố..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                Nội dung chi tiết kiến nghị <span className="text-red-600">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Mô tả cụ thể sự việc, địa điểm, thời gian phát sinh..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-2 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#a30000] hover:bg-red-800 text-white font-bold py-2.5 px-4 rounded shadow transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4 text-yellow-300" />
              <span>{submitting ? 'ĐANG GỬI...' : 'GỬI PHẢN ÁNH KIẾN NGHỊ'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: List of Processed Complaints */}
        <div className="lg:col-span-7 bg-white p-5 rounded border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <h3 className="text-base font-bold text-[#004282] font-serif">
              Danh sách Phản ánh & Kết quả xử lý công khai
            </h3>
            <button
              onClick={fetchFeedbacks}
              className="text-xs text-[#004282] font-bold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Cập nhật</span>
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8 text-xs text-slate-500">Đang tải danh sách phản ánh...</div>
          ) : feedbacks.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">Chưa có phản ánh nào được ghi nhận.</div>
          ) : (
            <div className="space-y-3">
              {feedbacks.map((item) => (
                <div key={item.id} className="p-4 rounded border border-slate-200 bg-slate-50 space-y-2 text-xs">
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-mono font-bold text-xs text-[#004282] bg-blue-100/70 px-2 py-0.5 rounded">
                      {item.id}
                    </span>

                    {item.status === 'resolved' ? (
                      <span className="bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Đã xử lý xong</span>
                      </span>
                    ) : (
                      <span className="bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Đang thụ lý giải quyết</span>
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-slate-900 text-sm font-serif">
                    {item.title}
                  </h4>

                  <div className="text-[11px] text-slate-500 font-sans">
                    Người gửi: <strong>{item.senderName}</strong> • Lĩnh vực: <strong>{item.category}</strong> • Ngày gửi: {item.createdAt}
                  </div>

                  <p className="text-slate-700 bg-white p-2.5 rounded border border-slate-200 italic font-sans">
                    "{item.content}"
                  </p>

                  {item.response && (
                    <div className="bg-blue-50/80 p-2.5 rounded border-l-3 border-[#004282] text-slate-800 mt-2">
                      <strong className="text-[#004282] block mb-0.5">Phản hồi từ UBND Phường Tân Mỹ:</strong>
                      {item.response}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
