import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import { provinces, regencies, districts } from "../data/locations";
import "./../index.css";

export default function MainLayout() {

  // ===== STATE ID (SOURCE OF TRUTH) =====
  const [provinceId, setProvinceId] = useState<number>(
    Number(localStorage.getItem("provinceId")) || 1
  );

  const [regencyId, setRegencyId] = useState<number>(
    Number(localStorage.getItem("regencyId")) || 1
  );

  const [districtId, setDistrictId] = useState<number>(
    Number(localStorage.getItem("districtId")) || 1
  );

  // ===== SIMPAN KE LOCALSTORAGE =====
  useEffect(() => {
    localStorage.setItem("provinceId", provinceId.toString());
    localStorage.setItem("regencyId", regencyId.toString());
    localStorage.setItem("districtId", districtId.toString());
  }, [provinceId, regencyId, districtId]);

  // ===== AMBIL NAMA DARI ID =====
  const province = provinces.find(p => p.id === provinceId)?.name || "-";
  const regency = regencies.find(r => r.id === regencyId)?.name || "-";
  const district = districts.find(d => d.id === districtId)?.name || "-";

  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* ===== SIDEBAR ===== */}
      <aside className="w-1/4 min-w-[280px] border-r border-slate-200 bg-white flex flex-col">

          <div className="px-8 py-8 relative">
            <h1 className="text-[30px] font-semibold text-grey-600 tracking-tight mb-2"
                style={{ marginLeft: '20px', marginTop: '25px' }}>
              Frontend Assessment
            </h1>
            <p className="text-[18px] text-gray-400"
                style={{ marginLeft: '20px', marginTop: '55px' }}>
              Filter Wilayah
            </p>
          </div>

        <FilterSidebar
          provinceId={provinceId}
          regencyId={regencyId}
          districtId={districtId}
          setProvinceId={setProvinceId}
          setRegencyId={setRegencyId}
          setDistrictId={setDistrictId}
        />

      </aside>

      {/* ===== CONTENT ===== */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="bg-white border-b border-slate-200 px-8 py-4">
          <div className="text-sm text-gray-500">
            Indonesia &gt; {province} &gt; {regency} &gt;
            <span className="text-blue-600 font-semibold"> {district}</span>
          </div>
        </header>

        {/* MAIN */}
        <main className="flex-1 bg-white px-8 py-16 text-center">

        <div className="text-center space-y-6">
        {/* PROVINSI */}
        <div className="space-y-2">
          <p className="text-xs tracking-widest text-blue-400 uppercase">PROVINSI</p>
          <h1 className="text-7xl font-bold text-gray-800">{province}</h1>
          <div className="my-4 text-gray-400 text-2xl">↓</div>
        </div>

        {/* KOTA / KABUPATEN */}
        <div className="space-y-2">
          <p className="text-xs tracking-widest text-blue-400 uppercase">KOTA / KABUPATEN</p>
          <h2 className="text-6xl font-semibold text-gray-800">{regency}</h2>
          <div className="my-4 text-gray-400 text-2xl">↓</div>
        </div>

        {/* KECAMATAN */}
        <div className="space-y-2">
          <p className="text-xs tracking-widest text-blue-400 uppercase">KECAMATAN</p>
          <h3 className="text-5xl font-semibold text-gray-800">{district}</h3>
        </div>
      </div>

          <div className="mt-12">
            <Outlet />
          </div>

        </main>
      </div>
    </div>
  );
}