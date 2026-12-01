import { useState, useMemo } from 'react';
import {
  Search,
  Bell,
  Heart,
  MapPin,
  ShieldCheck,
  MessageCircle,
  X,
  TrendingUp,
} from 'lucide-react';
import { ProductImage } from '../ProductImage';
import type { CampusZoneName, Product, ProductCategory } from '../../types/market';

interface HomeScreenProps {
  products: Product[];
  likedIds: string[];
  onToggleLike: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
  studentDeptLabel: string;
}

const CATEGORIES: ProductCategory[] = [
  '전체',
  '전공서적',
  '전자기기',
  '과잠/의류',
  '자취/생활',
  '실습/공구',
];

const ZONES: ('전체 구역' | CampusZoneName)[] = [
  '전체 구역',
  '도서관 앞',
  '7호관 로비',
  '학생회관',
  '본관 앞',
  '4호관 카페',
];

export function HomeScreen({
  products,
  likedIds,
  onToggleLike,
  onSelectProduct,
  studentDeptLabel,
}: HomeScreenProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('전체');
  const [selectedZone, setSelectedZone] = useState<'전체 구역' | CampusZoneName>('전체 구역');
  const [showAlerts, setShowAlerts] = useState(false);
  const [unreadAlerts, setUnreadAlerts] = useState(true);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === '전체' || item.category === selectedCategory;
      const matchesZone =
        selectedZone === '전체 구역' || item.zone === selectedZone;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.sellerDept.toLowerCase().includes(q) ||
        item.zone.toLowerCase().includes(q);
      return matchesCategory && matchesZone && matchesQuery;
    });
  }, [products, selectedCategory, selectedZone, searchQuery]);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Sticky Mobile Top App Bar */}
      <header className="shrink-0 bg-white border-b border-slate-200/80 px-4 pt-2.5 pb-2.5 z-20">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-[#0F2854] text-white flex items-center justify-center shrink-0">
              <span className="text-[11px] font-extrabold tracking-tighter">INHA</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-[16px] font-bold text-slate-900 tracking-tight truncate">
                  인하공전 마켓
                </h1>
                <ShieldCheck className="w-4 h-4 text-[#1D5BD6] shrink-0" />
              </div>
              <p className="text-[11px] text-slate-500 truncate">{studentDeptLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center transition-colors ${
                searchOpen ? 'bg-blue-50 text-[#1D5BD6]' : 'text-slate-700 hover:bg-slate-100'
              }`}
              aria-label="상품 검색"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setShowAlerts((prev) => !prev);
                setUnreadAlerts(false);
              }}
              className="relative min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="알림 보기"
            >
              <Bell className="w-5 h-5" />
              {unreadAlerts && (
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div className="mt-2.5 relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="전공책, 아이패드, 7호관, 과잠 검색..."
              autoFocus
              className="w-full h-10 pl-9 pr-9 rounded-xl bg-slate-100 text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-slate-400 hover:text-slate-700 p-1"
                aria-label="검색어 지우기"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {/* Notification Drawer Popover */}
        {showAlerts && (
          <div className="mt-2.5 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-[12px] space-y-2">
            <div className="flex items-center justify-between font-bold text-slate-900">
              <span>캠퍼스 거래 알림</span>
              <button
                type="button"
                onClick={() => setShowAlerts(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                닫기
              </button>
            </div>
            <div className="text-slate-600 leading-snug">
              · 이서준(항공기계 22학번)님이 공업수학 직거래 메시지를 보냈습니다.
            </div>
            <div className="text-slate-600 leading-snug">
              · 내일 오후 1시 7호관 로비 직거래 약속이 예정되어 있습니다.
            </div>
          </div>
        )}
      </header>

      {/* Scrollable Feed Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
        {/* Category Filter Tabs */}
        <div className="bg-white border-b border-slate-100 px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#0F2854] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Campus Safe-Zone Filter Bar */}
        <div className="px-4 pt-3 pb-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {ZONES.map((zone) => {
            const active = selectedZone === zone;
            return (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors border ${
                  active
                    ? 'bg-blue-50 border-[#1D5BD6] text-[#1D5BD6] font-semibold'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {zone !== '전체 구역' && <MapPin className="w-3 h-3" />}
                <span>{zone}</span>
              </button>
            );
          })}
        </div>

        {/* Behavioral Social Proof Strip */}
        <div className="mx-4 mt-2.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <TrendingUp className="w-4 h-4 text-[#1D5BD6] shrink-0" />
            <span className="text-[12px] font-medium text-slate-700 truncate">
              이번 주 교내 직거래 <strong className="text-[#0F2854] tabular-nums">48건</strong> 성사
            </span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 shrink-0 tabular-nums">
            노쇼율 0.8%
          </span>
        </div>

        {/* Product List */}
        <div className="px-4 mt-3 space-y-2.5">
          {filteredProducts.length === 0 ? (
            <div className="py-14 px-4 text-center bg-white rounded-2xl border border-slate-200/80">
              <p className="text-[14px] font-semibold text-slate-800">
                조건에 맞는 교내 물품이 없습니다
              </p>
              <p className="mt-1 text-[12px] text-slate-500">
                다른 카테고리나 캠퍼스 구역을 선택해 보세요.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('전체');
                  setSelectedZone('전체 구역');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-slate-100 text-[12px] font-semibold text-slate-700 hover:bg-slate-200"
              >
                필터 초기화
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const isLiked = likedIds.includes(product.id);
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="bg-white rounded-2xl border border-slate-200/80 p-3 flex gap-3.5 cursor-pointer hover:border-blue-300 active:scale-[0.995] transition-all"
                >
                  {/* Thumbnail */}
                  <div className="relative w-[104px] h-[104px] rounded-xl overflow-hidden shrink-0 bg-slate-100">
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full"
                    />
                    {product.status !== '판매중' && (
                      <div className="absolute inset-0 bg-slate-900/55 flex items-center justify-center">
                        <span className="text-[11px] font-bold text-white px-2 py-0.5 rounded bg-slate-900/80">
                          {product.status}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="font-semibold text-[#1D5BD6]">
                          {product.sellerDept} {product.sellerYear}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{product.createdAtLabel}</span>
                      </div>

                      <h2 className="mt-1 text-[14px] font-semibold text-slate-900 leading-snug line-clamp-2">
                        {product.title}
                      </h2>

                      <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate font-medium text-slate-700">
                          {product.zone}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums shrink-0">도보 {product.walkMinutes}분</span>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="text-[15px] font-bold text-slate-900 tabular-nums">
                          {product.price === 0
                            ? '나눔'
                            : `${product.price.toLocaleString('ko-KR')}원`}
                        </span>
                        {product.urgencyTag && (
                          <span className="text-[10px] font-semibold text-amber-700 truncate">
                            {product.urgencyTag}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0 text-[11px] text-slate-500 tabular-nums">
                        <span className="flex items-center gap-0.5">
                          <MessageCircle className="w-3.5 h-3.5 text-slate-400" />
                          {product.chatsCount}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(product.id);
                          }}
                          className="flex items-center gap-0.5 p-1 -mr-1 rounded-md hover:bg-slate-100"
                          aria-label={isLiked ? '찜 취소' : '찜하기'}
                        >
                          <Heart
                            className={`w-3.5 h-3.5 transition-colors ${
                              isLiked
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-slate-400'
                            }`}
                          />
                          <span className={isLiked ? 'text-rose-600 font-semibold' : ''}>
                            {product.likesCount + (isLiked ? 1 : 0)}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
