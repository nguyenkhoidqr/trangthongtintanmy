import React, { useState } from 'react';
import { ADMINISTRATIVE_PROCEDURES } from '../data/wardData';
import { AdministrativeProcedure } from '../types';
import { Search, FileText, Clock, CreditCard, CheckSquare, ExternalLink, Bot, HelpCircle } from 'lucide-react';

interface ThuTucProps {
  onOpenAiWithPrompt?: (promptText: string) => void;
}

export const ThuTucHanhChinhView: React.FC<ThuTucProps> = ({ onOpenAiWithPrompt }) => {
  const [selectedField, setSelectedField] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeProcedure, setActiveProcedure] = useState<AdministrativeProcedure | null>(null);

  const fields = ['all', 'Tư pháp - Hộ tịch', 'Đô thị - Xây dựng', 'Lao động - TBXH'];

  const filteredProcedures = ADMINISTRATIVE_PROCEDURES.filter((p) => {
    const matchesField = selectedField === 'all' || p.field === selectedField;
    const matchesSearch = 
      searchTerm === '' ||
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesField && matchesSearch;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>Danh mục Thủ tục Hành chính & Dịch vụ công Trực tuyến Phường Tân Mỹ</span>
        <span className="text-yellow-300 text-xs font-semibold">Cổng Dịch vụ công Trực tuyến</span>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded border border-slate-200 shadow-sm mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Field Filter Tabs */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {fields.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedField(f)}
              className={`py-1.5 px-3 rounded text-xs font-bold uppercase transition cursor-pointer ${selectedField === f ? 'bg-[#004282] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {f === 'all' ? 'Tất cả lĩnh vực' : f}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Tra cứu tên hoặc mã thủ tục..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs sm:text-sm py-2 pl-3 pr-8 rounded border border-slate-300 focus:outline-none focus:border-[#004282]"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
        </div>
      </div>

      {/* Procedure Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProcedures.map((proc) => (
          <div key={proc.id} className="bg-white rounded border border-slate-200 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start gap-2 mb-2">
                <span className="bg-red-700 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                  {proc.code}
                </span>
                <span className="text-xs font-bold text-[#004282] bg-blue-50 px-2 py-0.5 rounded">
                  {proc.field}
                </span>
              </div>

              <h4 className="text-base font-bold text-slate-900 font-serif leading-snug mb-2">
                {proc.name}
              </h4>

              <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                {proc.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded border border-slate-200 mb-3 font-sans">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                  <span><strong>Thời hạn:</strong> {proc.duration}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-700">
                  <CreditCard className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span><strong>Lệ phí:</strong> {proc.fee}</span>
                </div>
              </div>

              {/* Required Documents Checklist */}
              <div className="mb-4">
                <div className="text-xs font-bold text-slate-800 mb-1 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5 text-[#a30000]" />
                  <span>Thành phần hồ sơ cần chuẩn bị:</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4 font-sans">
                  {proc.requiredDocuments.map((doc, idx) => (
                    <li key={idx}>{doc}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <a
                href={proc.submissionOnlineUrl || "https://dichvucong.bocongan.gov.vn/?home=1"}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#004282] hover:bg-blue-900 text-white text-xs font-bold py-2 px-3 rounded shadow transition flex items-center gap-1.5"
              >
                <span>Nộp hồ sơ trực tuyến</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {onOpenAiWithPrompt && (
                <button
                  onClick={() => onOpenAiWithPrompt(`Hướng dẫn chi tiết thủ tục: ${proc.name}`)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 text-xs font-bold py-2 px-3 rounded transition flex items-center gap-1 cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5 text-slate-950" />
                  <span>Hỏi Trợ lý AI</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
