import { provinces, regencies, districts } from "../data/locations";

export default function FilterSidebar({
  provinceId, regencyId, districtId, setProvinceId, setRegencyId, setDistrictId
}: any) {

  const filteredRegencies = regencies.filter((r) => r.province_id === provinceId);
  const filteredDistricts = districts.filter((d) => d.regency_id === regencyId);

  return (
    <div className="bg-white p-10 rounded-[32px] shadow-xl shadow-slate-900/5 w-full max-w-[350px] mx-auto font-sans border border-slate-100 space-y-6">
      
      {/* PROVINSI */}
      <div className="relative">
        <label className="text-[11px] font-bold tracking-widest text-blue-600 uppercase block mb-2 pl-1">
          PROVINSI
        </label>
        <div className="relative group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">📍</span>
          <select 
            className="w-full h-[56px] pl-12 pr-10 rounded-2xl border-2 border-slate-100 bg-slate-50 text-[15px] font-semibold text-slate-700 appearance-none outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
            value={provinceId}
            onChange={(e) => setProvinceId(Number(e.target.value))}
          >
            {provinces.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</span>
        </div>
      </div>

      {/* KOTA */}
      <div className="relative">
        <label className="text-[11px] font-bold tracking-widest text-blue-600 uppercase block mb-2 pl-1">
          KOTA / KABUPATEN
        </label>
        <div className="relative group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">🏢</span>
          <select 
            className="w-full h-[56px] pl-12 pr-10 rounded-2xl border-2 border-slate-100 bg-slate-50 text-[15px] font-semibold text-slate-700 appearance-none outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
            value={regencyId}
            onChange={(e) => setRegencyId(Number(e.target.value))}
          >
            {filteredRegencies.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</span>
        </div>
      </div>

      {/* KECAMATAN */}
      <div className="relative">
        <label className="text-[11px] font-bold tracking-widest text-blue-600 uppercase block mb-2 pl-1">
          KECAMATAN
        </label>
        <div className="relative group">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 z-10 pointer-events-none">🚩</span>
          <select 
            className="w-full h-[56px] pl-12 pr-10 rounded-2xl border-2 border-slate-100 bg-slate-50 text-[15px] font-semibold text-slate-700 appearance-none outline-none focus:border-blue-500 focus:bg-white transition-all cursor-pointer"
            value={districtId}
            onChange={(e) => setDistrictId(Number(e.target.value))}
          >
            {filteredDistricts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</span>
        </div>
      </div>

      {/* BUTTON */}
      <button 
        className="w-full h-[52px] rounded-2xl border-2 border-blue-600 bg-white text-blue-600 font-bold text-[13px] uppercase tracking-wider flex items-center justify-center gap-2 mt-3 hover:bg-blue-50 active:scale-95 transition-all"
        onClick={() => { setProvinceId(1); setRegencyId(1); setDistrictId(1); }}
      >
        🔄 Reset Lokasi
      </button>
    </div>
  );
}