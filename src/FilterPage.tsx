import { useLoaderData, useSearchParams } from 'react-router-dom';

interface Province {
  id: number;
  name: string;
}

interface Regency {
  id: number;
  name: string;
  province_id: number;
}

interface District {
  id: number;
  name: string;
  regency_id: number;
}

interface RegionsData {
  provincies: Province[];
  regencies: Regency[];
  districts: District[];
}

export async function loader() {
  const response = await fetch('/data/indonesia_regions.json');
  if (!response.ok) throw new Error('Failed to load regions data');
  return response.json() as Promise<RegionsData>;
}

export default function FilterPage() {
  const data = useLoaderData() as RegionsData;
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedProvinceId = searchParams.get('province') ? Number(searchParams.get('province')) : null;
  const selectedRegencyId = searchParams.get('regency') ? Number(searchParams.get('regency')) : null;
  const selectedDistrictId = searchParams.get('district') ? Number(searchParams.get('district')) : null;

  const selectedProvince = data.provincies.find(p => p.id === selectedProvinceId) ?? null;
  const selectedRegency = data.regencies.find(r => r.id === selectedRegencyId) ?? null;
  const selectedDistrict = data.districts.find(d => d.id === selectedDistrictId) ?? null;

  const filteredRegencies = selectedProvinceId
    ? data.regencies.filter(r => r.province_id === selectedProvinceId)
    : [];

  const filteredDistricts = selectedRegencyId
    ? data.districts.filter(d => d.regency_id === selectedRegencyId)
    : [];

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ province: value });
    } else {
      setSearchParams({});
    }
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && selectedProvinceId) {
      setSearchParams({ province: String(selectedProvinceId), regency: value });
    } else if (selectedProvinceId) {
      setSearchParams({ province: String(selectedProvinceId) });
    }
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    if (value && selectedProvinceId && selectedRegencyId) {
      setSearchParams({
        province: String(selectedProvinceId),
        regency: String(selectedRegencyId),
        district: value,
      });
    } else if (selectedProvinceId && selectedRegencyId) {
      setSearchParams({
        province: String(selectedProvinceId),
        regency: String(selectedRegencyId),
      });
    }
  };

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="flex min-h-screen bg-gray-50">

      <aside className="w-76 bg-gray-50 border-r border-gray-200 p-6 flex flex-col gap-8 shrink-0">
        
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#4b8be2" className="size-6">
                <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM6.262 6.072a8.25 8.25 0 1 0 10.562-.766 4.5 4.5 0 0 1-1.318 1.357L14.25 7.5l.165.33a.809.809 0 0 1-1.086 1.085l-.604-.302a1.125 1.125 0 0 0-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 0 1-2.288 4.04l-.723.724a1.125 1.125 0 0 1-1.298.21l-.153-.076a1.125 1.125 0 0 1-.622-1.006v-1.089c0-.298-.119-.585-.33-.796l-1.347-1.347a1.125 1.125 0 0 1-.21-1.298L9.75 12l-1.64-1.64a6 6 0 0 1-1.676-3.257l-.172-1.03Z" clip-rule="evenodd" />
            </svg>
          </div>
          <span className="font-bold text-gray-900 text-lg leading-tight">Frontend Assessment</span>
        </div>


        <div className="flex flex-col gap-9">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Filter Wilayah</p>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase">Provinsi</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498 4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 0 0-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0Z" />
                </svg>
              </span>
              <select
                name="province"
                value={selectedProvinceId ?? ''}
                onChange={handleProvinceChange}
                className="w-full border border-gray-500 rounded-xl pl-9 pr-9 py-3 appearance-none bg-transparent text-sm text-black font-medium focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm"
              >
                <option value="">Pilih Provinsi</option>
                {data.provincies.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase">Kota/Kabupaten</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
                  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
                  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
                  <path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>
                </svg>
              </span>
              <select
                name="regency"
                value={selectedRegencyId ?? ''}
                onChange={handleRegencyChange}
                disabled={!selectedProvinceId}
                className="w-full border border-gray-500 rounded-xl pl-9 pr-9 py-3 appearance-none bg-transparent text-sm text-black font-medium focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <option value="">Pilih Kota/Kabupaten</option>
                {filteredRegencies.map(r => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase">Kecamatan</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </span>
              <select
                name="district"
                value={selectedDistrictId ?? ''}
                onChange={handleDistrictChange}
                disabled={!selectedRegencyId}
                className="w-full border border-gray-500 rounded-xl pl-9 pr-9 py-3 appearance-none bg-transparent text-sm text-black font-medium focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <option value="">Pilih Kecamatan</option>
                {filteredDistricts.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="mt-2 border border-blue-500 text-gray-500 rounded-xl py-3 text-sm font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 tracking-widest uppercase"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13.013 3H2l8 9.46V19l4 2v-8.54l.9-1.055"/>
              <path d="m22 3-5 5"/><path d="m17 3 5 5"/>
            </svg>
            <span>Reset</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <nav className="breadcrumb px-12 py-8 text-sm text-gray-400 flex items-center gap-1 border-b border-gray-200 bg-white tracking-wider">
          <span className={!selectedProvince ? 'text-blue-400 font-semibold' : ''}>Indonesia</span>
          {selectedProvince && (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-1 shrink-0"><polyline points="9 18 15 12 9 6"/></svg>
              <span className={!selectedRegency ? 'text-blue-400 font-semibold' : ''}>{selectedProvince.name}</span>
            </>
          )}
          {selectedRegency && (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-1 shrink-0"><polyline points="9 18 15 12 9 6"/></svg>
              <span className={!selectedDistrict ? 'text-blue-400 font-semibold' : ''}>{selectedRegency.name}</span>
            </>
          )}
          {selectedDistrict && (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-1 shrink-0"><polyline points="9 18 15 12 9 6"/></svg>
              <span className="text-blue-400 font-semibold">{selectedDistrict.name}</span>
            </>
          )}
        </nav>

        <main className="flex-1 flex flex-col items-center justify-center gap-8 p-12 bg-gray-50">
          {selectedProvince ? (
            <>
              <div className="flex flex-col items-center gap-2">
                <p className="text-xs font-semibold text-blue-300 uppercase tracking-widest">Provinsi</p>
                <h1 className="text-6xl font-bold text-gray-900">{selectedProvince.name}</h1>
              </div>

              {selectedRegency && (
                <>
                  <span className="text-gray-300 text-xl">↓</span>
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-xs font-semibold text-blue-300 uppercase tracking-widest">Kota / Kabupaten</p>
                    <h2 className="text-5xl font-bold text-gray-900">{selectedRegency.name}</h2>
                  </div>

                  {selectedDistrict && (
                    <>
                      <span className="text-gray-300 text-xl">↓</span>
                      <div className="flex flex-col items-center gap-2">
                        <p className="text-xs font-semibold text-blue-300 uppercase tracking-widest">Kecamatan</p>
                        <h3 className="text-4xl font-bold text-gray-900">{selectedDistrict.name}</h3>
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          ) : (
            <p className="text-gray-400 text-lg">Pilih wilayah untuk menampilkan data.</p>
          )}
        </main>
      </div>
    </div>
  );
}