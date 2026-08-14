import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { Bot, Send, X, Sparkles, User, RefreshCw, MessageCircle } from 'lucide-react';

interface AiChatbotProps {
  initialPrompt?: string | null;
  onClearInitialPrompt?: () => void;
}

export const AiChatbotModal: React.FC<AiChatbotProps> = ({ initialPrompt, onClearInitialPrompt }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'bot',
      text: 'Kính chào Ông/Bà! Tôi là Trợ lý AI Dịch vụ công Phường Tân Mỹ, TP. Hồ Chí Minh. Tôi có thể hỗ trợ giải đáp quy trình thủ tục hành chính, giấy tờ cần chuẩn bị, lịch làm việc hoặc hotline tiếp công dân. Xin hỏi Ông/Bà cần hỗ trợ thông tin gì?',
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Thủ tục đăng ký khai sinh trẻ em",
    "Cấp Giấy xác nhận tình trạng hôn nhân",
    "Giờ làm việc bộ phận Một cửa",
    "Thủ tục xin phép sửa chữa nhà ở",
    "Đăng ký tạm trú / VNeID"
  ];

  useEffect(() => {
    if (initialPrompt) {
      setIsOpen(true);
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) {
        onClearInitialPrompt();
      }
    }
  }, [initialPrompt]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text.trim() })
      });
      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || "Không nhận được phản hồi từ hệ thống.",
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: "Có lỗi xảy ra khi kết nối máy chủ. Vui lòng liên hệ UBND Phường Tân Mỹ qua hotline: (028) 3785 0949.",
          timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Chatbot Button (Trigger) with Pulse Animation */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        title="Trợ lý ảo AI Dịch vụ công Phường Tân Mỹ"
        className="fixed bottom-6 right-6 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-tr from-[#004282] via-blue-700 to-indigo-800 text-yellow-300 rounded-full shadow-2xl z-50 flex flex-col items-center justify-center border-2 border-yellow-300 cursor-pointer hover:scale-105 transition-transform duration-300 animate-pulse hover:animate-none"
      >
        <div className="relative flex items-center justify-center">
          <Bot className="w-8 h-8 text-yellow-300" />
          <Sparkles className="w-4 h-4 text-white absolute -top-1 -right-1 animate-ping" />
        </div>
        <span className="text-[9px] font-bold text-white uppercase tracking-tighter mt-0.5">TRỢ LÝ AI</span>
      </button>

      {/* Chat Window Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[92vw] sm:w-[420px] h-[550px] max-h-[80vh] bg-white rounded-xl shadow-2xl border border-slate-300 z-50 flex flex-col overflow-hidden font-sans">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#004282] to-[#002147] text-white p-3.5 flex justify-between items-center border-b-2 border-yellow-400">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-yellow-400 text-slate-900 flex items-center justify-center font-bold shadow">
                <Bot className="w-5 h-5 text-[#004282]" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold font-serif uppercase tracking-wide text-yellow-300">
                  Trợ lý AI Phường Tân Mỹ
                </h3>
                <p className="text-[10px] text-slate-200 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  <span>Trực tuyến 24/7 • Giải đáp Dịch vụ công</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-50 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-full bg-[#004282] text-yellow-300 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-lg leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#004282] text-white rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none whitespace-pre-wrap font-sans'
                  }`}
                >
                  <div>{msg.text}</div>
                  <div className={`text-[9px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-[#a30000] text-white flex items-center justify-center shrink-0 mt-1 font-bold text-[10px]">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 items-center text-slate-500 text-xs italic bg-white p-2.5 rounded border border-slate-200 max-w-[70%]">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#004282]" />
                <span>Trợ lý AI đang tra cứu quy định...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="p-2 bg-slate-100 border-t border-slate-200 flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none text-[11px]">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                className="bg-white hover:bg-yellow-100 border border-slate-300 hover:border-yellow-500 text-slate-700 py-1 px-2 rounded-full font-medium transition shrink-0 cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-2.5 bg-white border-t border-slate-200 flex gap-2 items-center">
            <input
              type="text"
              placeholder="Nhập câu hỏi về thủ tục hành chính Phường Tân Mỹ..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 text-xs py-2 px-3 border border-slate-300 rounded focus:outline-none focus:border-[#004282]"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={loading || !inputText.trim()}
              className="bg-[#004282] hover:bg-blue-900 disabled:opacity-50 text-white p-2 rounded transition shadow cursor-pointer"
            >
              <Send className="w-4 h-4 text-yellow-300" />
            </button>
          </div>

        </div>
      )}
    </>
  );
};
