import React from 'react';
import { BarChart3, Info } from 'lucide-react';

export const BaoCaoDtiView: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm flex justify-between items-center">
        <span>Báo cáo chỉ số Phường Tân Mỹ</span>
        <span className="text-yellow-300 text-xs font-mono">2026</span>
      </div>

      <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm text-center space-y-4 my-8">
        <div className="w-12 h-12 rounded-full bg-blue-50 text-[#004282] flex items-center justify-center mx-auto border border-blue-100">
          <Info className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-slate-800 font-serif">
          Nội dung chi tiết Báo cáo chỉ số hiện đang tạm tắt
        </h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
          Mục "Báo cáo chỉ số" được duy trì danh mục trên thanh điều hướng. Nội dung báo cáo dữ liệu bên trong đang được tạm tắt theo cấu hình quản trị hệ thống.
        </p>
      </div>
    </div>
  );
};
