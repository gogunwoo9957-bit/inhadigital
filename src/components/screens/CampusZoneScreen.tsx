import { useState } from 'react';
import { MapPin, ShieldCheck, Navigation, Users, ChevronRight } from 'lucide-react';
import { CAMPUS_ZONES } from '../../data/mockData';
import { ProductImage } from '../ProductImage';
import type { CampusZoneName, Product } from '../../types/market';

interface CampusZoneScreenProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function CampusZoneScreen({ products, onSelectProduct }: CampusZoneScreenProps) {
  const [selectedZone, setSelectedZone] = useState<CampusZoneName>('도서관 앞');

  const activeZoneInfo =
    CAMPUS_ZONES.find((z) => z.name === selectedZone) || CAMPUS_ZONES[0];

  const zoneProducts = products.filter((p) => p.zone === selectedZone);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Header */}
      <header className="shrink-0 bg-white border-b border-slate-200/80 px-4 py-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[17px] font-bold text-slate-900 tracking-tight">
              캠퍼스 안전거래 구역
            </h1>
            <p className="text-[11px] text-slate-500 mt-0.5">
              CCTV·유동인구가 확보된 인하공전 교내 지정 장소
            </p>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>안심존 5곳</span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-5">
        {/* Stylized Campus Map Card */}
        <div className="mx-4 mt-3.5 bg-[#0F2854] rounded-2xl p-4 text-white relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-semibold text-blue-200">
              인하공전 캠퍼스 직거래 존
            </span>
            <span className="text-[11px] text-emerald-300 font-medium tabular-nums">
              오늘 성사 {activeZoneInfo.activeTradesToday}건
            </span>
          </div>

          {/* Interactive Campus Building Selector Grid */}
          <div className="grid grid-cols-2 gap-2">
            {CAMPUS_ZONES.map((zone) => {
              const isSelected = zone.name === selectedZone;
              const count = products.filter((p) => p.zone === zone.name).length;
              return (
                <button
                  key={zone.name}
                  type="button"
                  onClick={() => setSelectedZone(zone.name)}
                  className={`text-left p-2.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-white text-[#0F2854] border-white shadow-sm'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold truncate">{zone.name}</span>
                    <span
                      className={`text-[10px] font-bold tabular-nums ${
                        isSelected ? 'text-[#1D5BD6]' : 'text-blue-200'
                      }`}
                    >
                      {count}개
                    </span>
                  </div>
                  <div
                    className={`text-[10px] mt-0.5 truncate ${
                      isSelected ? 'text-slate-500' : 'text-blue-100/70'
                    }`}
                  >
                    {zone.walkFromGate}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Zone Safety Details */}
        <div className="mx-4 mt-3 bg-white rounded-2xl border border-slate-200/80 p-3.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#1D5BD6]" />
                <h2 className="text-[14px] font-bold text-slate-900">
                  {activeZoneInfo.name} · {activeZoneInfo.buildingCode}
                </h2>
              </div>
              <p className="text-[12px] text-slate-600 mt-1">
                {activeZoneInfo.spotDetail}
              </p>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-600">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-emerald-600" />
              {activeZoneInfo.safetyNote}
            </span>
            <span className="flex items-center gap-1 font-semibold text-[#1D5BD6] shrink-0">
              <Navigation className="w-3 h-3" />
              {activeZoneInfo.walkFromGate}
            </span>
          </div>
        </div>

        {/* Zone Products */}
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-[13px] font-bold text-slate-900">
              {selectedZone} 직거래 가능 물품 ({zoneProducts.length})
            </h3>
            <span className="text-[11px] text-slate-500">클릭 시 상세 이동</span>
          </div>

          {zoneProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 py-10 px-4 text-center">
              <p className="text-[13px] font-semibold text-slate-700">
                현재 {selectedZone}에 등록된 물품이 없습니다
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                다른 안전거래 구역을 선택해 보세요.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {zoneProducts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="w-full text-left bg-white rounded-2xl border border-slate-200/80 p-3 flex items-center gap-3 hover:border-blue-300 transition-colors"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <ProductImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] text-[#1D5BD6] font-semibold">
                      {item.sellerDept} {item.sellerYear} · {item.createdAtLabel}
                    </div>
                    <div className="text-[13px] font-semibold text-slate-900 truncate mt-0.5">
                      {item.title}
                    </div>
                    <div className="text-[14px] font-bold text-slate-900 tabular-nums mt-1">
                      {item.price === 0
                        ? '나눔'
                        : `${item.price.toLocaleString('ko-KR')}원`}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
