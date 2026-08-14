import React, { useState } from 'react';
import { ORGANIZATIONAL_STRUCTURE, WARD_INFO } from '../data/wardData';
import { Landmark, ShieldCheck, Users, Search, Building2, MapPin, Table as TableIcon, LayoutGrid, Award, CheckCircle2, Phone } from 'lucide-react';

export const SoDoView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const filteredSections = ORGANIZATIONAL_STRUCTURE.filter((section) => {
    if (activeTab !== 'all' && section.id !== activeTab) return false;
    return true;
  }).map((section) => {
    if (!searchQuery.trim()) return section;
    const query = searchQuery.toLowerCase().trim();
    const matchedPeople = section.people.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.role.toLowerCase().includes(query) ||
        (p.organization && p.organization.toLowerCase().includes(query)) ||
        (p.note && p.note.toLowerCase().includes(query))
    );
    return { ...section, people: matchedPeople };
  }).filter((section) => section.people.length > 0);

  const getSectionBorderColor = (id: string) => {
    switch (id) {
      case 'ban-thuong-vu':
        return '#a30000';
      case 'thuong-truc-hdnd':
        return '#004282';
      case 'thuong-truc-ubnd':
        return '#15803d';
      case 'ban-thuong-truc-mttq':
        return '#b45309';
      default:
        return '#004282';
    }
  };

  const getSectionBadgeColor = (id: string) => {
    switch (id) {
      case 'ban-thuong-vu':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'thuong-truc-hdnd':
        return 'bg-blue-50 text-[#004282] border-blue-200';
      case 'thuong-truc-ubnd':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'ban-thuong-truc-mttq':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-6 font-sans">
      
      {/* Title Bar */}
      <div className="bg-[#004282] text-white py-3 px-4 text-sm sm:text-base font-bold uppercase tracking-wide border-l-[5px] border-[#a30000] font-serif mb-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="flex items-center gap-2">
          <Landmark className="w-5 h-5 text-yellow-300" />
          <span>Danh sách lãnh đạo & Cơ cấu tổ chức Phường Tân Mỹ</span>
        </div>
        <span className="text-yellow-300 text-xs font-mono bg-blue-900/80 px-2.5 py-1 rounded border border-blue-700">
          P.TÂN MỸ - TP. HỒ CHÍ MINH
        </span>
      </div>

      {/* Ward Metric Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <div className="bg-white p-3.5 rounded border border-slate-200 shadow-sm border-t-4 border-t-[#004282]">
          <div className="text-xs text-slate-500 font-bold uppercase">Dân số toàn phường</div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 font-serif mt-0.5">{WARD_INFO.population}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Thống kê chính thức</div>
        </div>
        <div className="bg-white p-3.5 rounded border border-slate-200 shadow-sm border-t-4 border-t-[#a30000]">
          <div className="text-xs text-slate-500 font-bold uppercase">Diện tích tự nhiên</div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 font-serif mt-0.5">{WARD_INFO.area}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Địa bàn sáp nhập</div>
        </div>
        <div className="bg-white p-3.5 rounded border border-slate-200 shadow-sm border-t-4 border-t-emerald-600">
          <div className="text-xs text-slate-500 font-bold uppercase">Địa bàn Khu phố</div>
          <div className="text-xl sm:text-2xl font-bold text-slate-900 font-serif mt-0.5">22 Khu phố</div>
          <div className="text-[11px] text-slate-500 mt-0.5">Kiện toàn đồng bộ</div>
        </div>
        <div className="bg-white p-3.5 rounded border border-slate-200 shadow-sm border-t-4 border-t-amber-600">
          <div className="text-xs text-slate-500 font-bold uppercase">Trụ sở hành chính</div>
          <div className="text-xs font-bold text-slate-800 line-clamp-2 mt-1">
            Số 7 đường Tân Phú, P. Tân Mỹ
          </div>
          <div className="text-[11px] text-slate-500 mt-0.5">Đảng ủy - HĐND - UBND - MTTQ</div>
        </div>
      </div>

      {/* Control Bar: Filter Tabs, Search & View Toggle */}
      <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm mb-6 space-y-4">
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3">
          
          {/* Organ Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded transition cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#004282] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Tất cả các khối ({ORGANIZATIONAL_STRUCTURE.reduce((acc, s) => acc + s.people.length, 0)})
            </button>
            {ORGANIZATIONAL_STRUCTURE.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setActiveTab(sec.id)}
                className={`px-3 py-1.5 rounded transition cursor-pointer ${
                  activeTab === sec.id
                    ? 'bg-[#004282] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {sec.id === 'ban-thuong-vu' && 'Ban Thường vụ Đảng ủy (9)'}
                {sec.id === 'thuong-truc-hdnd' && 'Thường trực HĐND (4)'}
                {sec.id === 'thuong-truc-ubnd' && 'Thường trực UBND (4)'}
                {sec.id === 'ban-thuong-truc-mttq' && 'Ban TT UBMTTQ (3)'}
              </button>
            ))}
          </div>

          {/* Search Box & View Mode Toggle */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                placeholder="Tìm họ tên, chức vụ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded focus:ring-2 focus:ring-[#004282] focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            </div>

            <div className="flex items-center border border-slate-300 rounded overflow-hidden p-0.5 bg-slate-100 shrink-0">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 transition ${
                  viewMode === 'cards' ? 'bg-white text-[#004282] shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Xem dạng thẻ"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Thẻ</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 transition ${
                  viewMode === 'table' ? 'bg-white text-[#004282] shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Xem dạng bảng hành chính"
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Biểu bảng</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Main Content Area */}
      {filteredSections.length === 0 ? (
        <div className="bg-white p-8 rounded-lg border border-slate-200 text-center text-slate-500 my-6">
          <p className="text-sm">Không tìm thấy cán bộ lãnh đạo phù hợp với từ khóa "{searchQuery}".</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveTab('all'); }}
            className="mt-3 text-xs text-[#004282] font-bold hover:underline"
          >
            Xóa bộ lọc để xem toàn bộ danh sách
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredSections.map((section) => (
            <div key={section.id} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
              
              {/* Section Header */}
              <div className={`py-2.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-wider font-serif shadow-sm flex items-center justify-between ${section.bgColor}`}>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-yellow-300" />
                  <span>{section.title}</span>
                </div>
                <span className="text-[11px] font-sans font-normal opacity-90">
                  {section.people.length} đồng chí
                </span>
              </div>

              {/* View Mode: Cards */}
              {viewMode === 'cards' ? (
                <div className="p-4 bg-slate-50/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {section.people.map((person, index) => (
                      <div 
                        key={index} 
                        className="bg-white p-4 rounded-md border border-slate-200 border-l-[4px] shadow-sm hover:shadow transition flex flex-col justify-between"
                        style={{ borderLeftColor: getSectionBorderColor(section.id) }}
                      >
                        <div>
                          {/* Role Badge */}
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <span className={`text-[11px] font-bold uppercase px-2 py-0.5 rounded border inline-block ${getSectionBadgeColor(section.id)}`}>
                              {person.role}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400 font-bold">
                              #{index + 1}
                            </span>
                          </div>

                          {/* Full Name */}
                          <h4 className="text-base font-bold text-slate-900 font-serif mt-1">
                            {person.name}
                          </h4>

                          {/* Organization */}
                          {person.organization && (
                            <div className="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                              <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span>Cơ quan: <strong className="text-slate-800">{person.organization}</strong></span>
                            </div>
                          )}
                        </div>

                        {/* Note / Dual Role */}
                        {person.note && (
                          <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-slate-500 italic flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            <span>Ghi chú: {person.note}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* View Mode: Official Administrative Table */
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 font-serif uppercase text-[11px] border-b border-slate-200">
                        <th className="py-2.5 px-3 font-bold text-center w-12 border-r border-slate-200">TT</th>
                        <th className="py-2.5 px-4 font-bold border-r border-slate-200">Họ và tên</th>
                        <th className="py-2.5 px-4 font-bold border-r border-slate-200">Chức vụ</th>
                        <th className="py-2.5 px-4 font-bold border-r border-slate-200">Cơ quan công tác</th>
                        <th className="py-2.5 px-4 font-bold">Ghi chú</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-sans">
                      {section.people.map((person, index) => (
                        <tr key={index} className="hover:bg-slate-50 transition">
                          <td className="py-2.5 px-3 text-center font-bold text-slate-500 border-r border-slate-200 font-mono">
                            {index + 1}
                          </td>
                          <td className="py-2.5 px-4 font-bold text-slate-900 border-r border-slate-200 font-serif text-sm">
                            {person.name}
                          </td>
                          <td className="py-2.5 px-4 text-slate-800 border-r border-slate-200 font-semibold">
                            <span className={`px-2 py-0.5 rounded border inline-block text-[11px] ${getSectionBadgeColor(section.id)}`}>
                              {person.role}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-slate-700 border-r border-slate-200">
                            {person.organization || 'UBND Phường'}
                          </td>
                          <td className="py-2.5 px-4 text-slate-500 italic">
                            {person.note || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* Official Footnote & Standard Protocol */}
      <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm mt-6 text-xs text-slate-700 space-y-2">
        <div className="flex items-center gap-2 font-bold text-[#004282] uppercase font-serif text-sm border-b border-slate-100 pb-2">
          <Award className="w-4 h-4 text-[#a30000]" />
          <span>Quy chế hoạt động & Phân công trách nhiệm lãnh đạo Phường Tân Mỹ</span>
        </div>
        <p className="leading-relaxed">
          • <strong>Trụ sở làm việc tập trung:</strong> Số 7 đường Tân Phú, phường Tân Mỹ, TPHCM là địa điểm làm việc chính thức của Đảng ủy, Thường trực HĐND, Thường trực UBND và Ban Thường trực Ủy ban Mặt trận Tổ quốc Việt Nam Phường Tân Mỹ.
        </p>
        <p className="leading-relaxed">
          • <strong>Bộ phận tiếp nhận và trả kết quả:</strong> Tiếp nhận hồ sơ hành chính và giải quyết yêu cầu của công dân theo cơ chế Một cửa - Một cửa liên thông hiện đại tại Trụ sở UBND Phường và Trung tâm Phục vụ Hành chính công (Số 4 Đường số 4, Phường Tân Mỹ).
        </p>
      </div>

    </div>
  );
};


