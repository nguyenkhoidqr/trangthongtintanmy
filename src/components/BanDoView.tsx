import React, { useState } from 'react';
import { WARD_INFO, KHU_PHO_DIRECTORY } from '../data/wardData';
import { MapPin, Navigation, Compass, ExternalLink, Layers } from 'lucide-react';

export const BanDoView: React.FC = () => {
  const [selectedKp, setSelectedKp] = useState<number | null>(null);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      <div className="bg-[#004282] text-white py-2.5 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-4 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <span>Bản đồ ranh giới địa giới hành chính & 22 Khu phố Phường Tân Mỹ</span>
        <span className="text-yellow-300 text-xs font-mono uppercase">
          DIỆN TÍCH: {WARD_INFO.area} • DÂN SỐ: {WARD_INFO.population} • MẬT ĐỘ: {WARD_INFO.density}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        
        {/* Map Container */}
        <div className="lg:col-span-3 bg-white rounded border border-slate-300 overflow-hidden shadow-md">
          <div className="w-full h-[500px] bg-slate-100">
            <iframe
              title="Bản đồ Phường Tân Mỹ"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15680.123456789!2d106.715!3d10.738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f928e454841%3A0x6b8f10efd8e3b4!2zIFTDom4gTeG7uSwgUXXhuq1uIDcsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCwgVmnhu4d0IE5hbQ!5e0!3m2!1svi!2s!4v1717000000000!5m2!1svi!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>

        {/* Boundary & Directions Info Sidebar */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded border border-slate-200 shadow-sm">
            <h4 className="font-bold text-[#004282] text-sm uppercase font-serif mb-2 pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[#a30000]" />
              <span>Ranh giới tiếp giáp</span>
            </h4>
            <ul className="text-xs space-y-2 text-slate-700 font-sans">
              <li><strong className="text-slate-900">• Phía Bắc:</strong> Giáp Phường Tân Thuận Tây & Sông Sài Gòn</li>
              <li><strong className="text-slate-900">• Phía Nam:</strong> Giáp Phường Phú Mỹ / Khu đô thị Nam TP</li>
              <li><strong className="text-slate-900">• Phía Đông:</strong> Giáp Phường Bình Thuận / Huỳnh Tấn Phát</li>
              <li><strong className="text-slate-900">• Phía Tây:</strong> Giáp Phường Tân Kiểng & Nguyễn Thị Thập</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded border border-slate-200 shadow-sm">
            <h4 className="font-bold text-[#004282] text-sm uppercase font-serif mb-2 pb-1 border-b border-slate-100 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#004282]" />
              <span>Trụ sở UBND Phường</span>
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-sans mb-3">
              {WARD_INFO.address}
            </p>
            <a
              href="https://maps.google.com/?q=104+Nguyen+Thi+Thap+Tan+My+District+7+Ho+Chi+Minh+City"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#004282] hover:bg-blue-900 text-white font-bold text-xs py-2 px-3 rounded shadow transition flex items-center justify-center gap-2 text-center"
            >
              <Navigation className="w-3.5 h-3.5 text-yellow-300" />
              <span>Chỉ đường Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-3 rounded text-xs text-slate-800">
            <p className="font-bold text-[#a30000] mb-1">📌 Lưu ý khi đến làm việc:</p>
            <p>Bộ phận Một cửa hỗ trợ giữ xe miễn phí cho công dân đến liên hệ giải quyết thủ tục hành chính tại Trụ sở UBND Phường Tân Mỹ.</p>
          </div>
        </div>

      </div>

      {/* 22 Khu Pho Details Grid from Official Map */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#a30000]" />
            <h3 className="font-bold text-[#004282] text-base uppercase font-serif">
              Thống kê diện tích & Quy mô 22 Khu phố Phường Tân Mỹ
            </h3>
          </div>
          <span className="text-xs bg-red-100 text-red-900 border border-red-200 font-bold px-3 py-1 rounded font-mono">
            BẢN ĐỒ CHÍNH THỨC 2026
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {KHU_PHO_DIRECTORY.map((kp) => (
            <div 
              key={kp.kpNumber}
              onClick={() => setSelectedKp(selectedKp === kp.kpNumber ? null : kp.kpNumber)}
              className={`p-3 rounded border text-xs cursor-pointer transition ${
                selectedKp === kp.kpNumber 
                  ? 'bg-blue-900 text-white border-blue-900 shadow-md ring-2 ring-blue-300' 
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-blue-700 hover:bg-white'
              }`}
            >
              <div className="font-bold font-serif text-xs mb-1 flex items-center justify-between">
                <span>KP {kp.kpNumber}</span>
                {kp.youthLeader && <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" title="Có Chi đoàn TN"></span>}
              </div>
              <p className={`text-[11px] truncate mb-1.5 ${selectedKp === kp.kpNumber ? 'text-blue-100' : 'text-slate-600'}`}>
                {kp.nameKP.replace(`Khu phố ${kp.kpNumber}`, '').replace('()', '') || 'Dân cư hiện hữu'}
              </p>
              <div className="space-y-0.5 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span>Diện tích:</span>
                  <strong className="font-bold">{kp.areaHa || 'N/A'}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Sô hộ dân:</span>
                  <strong className="font-bold">{kp.householdCount || 'N/A'}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedKp && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-xs space-y-2 mt-2">
            {(() => {
              const kp = KHU_PHO_DIRECTORY.find(k => k.kpNumber === selectedKp);
              if (!kp) return null;
              return (
                <div>
                  <h4 className="font-bold text-[#004282] text-sm font-serif mb-1">
                    Chi tiết địa bàn {kp.nameKP} (Diện tích: {kp.areaHa} | Quy mô: {kp.householdCount})
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-slate-700 mt-2">
                    <div>
                      <strong className="text-slate-900 block font-bold">Trưởng Ban CT Mặt trận:</strong>
                      <span>{kp.frontLeader.name} ({kp.frontLeader.phone})</span>
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-bold">Chi hội trưởng Cựu chiến binh:</strong>
                      <span>{kp.ccbLeader.name} ({kp.ccbLeader.phone})</span>
                    </div>
                    <div>
                      <strong className="text-slate-900 block font-bold">Chi hội trưởng Phụ nữ:</strong>
                      <span>{kp.womenLeader.name} ({kp.womenLeader.phone})</span>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

    </div>
  );
};
