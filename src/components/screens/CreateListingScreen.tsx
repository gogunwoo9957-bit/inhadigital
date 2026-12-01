import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Camera, MapPin, Check, Sparkles } from 'lucide-react';
import { PRODUCT_IMAGES } from '../../data/mockData';
import { ProductImage } from '../ProductImage';
import type {
  CampusZoneName,
  Product,
  ProductCategory,
  ProductCondition,
  StudentProfile,
} from '../../types/market';

interface CreateListingScreenProps {
  currentUser: StudentProfile;
  onCreateProduct: (product: Product) => void;
  onCancel: () => void;
}

const SELL_CATEGORIES: Exclude<ProductCategory, '전체'>[] = [
  '전공서적',
  '전자기기',
  '과잠/의류',
  '자취/생활',
  '실습/공구',
];

const CONDITIONS: ProductCondition[] = [
  '미개봉/새상품',
  '거의 새것',
  '사용감 적음',
  '사용감 있음',
];

const ZONES: CampusZoneName[] = [
  '도서관 앞',
  '7호관 로비',
  '학생회관',
  '본관 앞',
  '4호관 카페',
];

const SAMPLE_PRESETS = [
  { label: '전공서적', url: PRODUCT_IMAGES.mathBook },
  { label: '태블릿', url: PRODUCT_IMAGES.ipadAir },
  { label: '과잠바', url: PRODUCT_IMAGES.varsityJacket },
  { label: '계산기', url: PRODUCT_IMAGES.calculator },
];

export function CreateListingScreen({
  currentUser,
  onCreateProduct,
  onCancel,
}: CreateListingScreenProps) {
  const [imageUrl, setImageUrl] = useState(PRODUCT_IMAGES.mathBook);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<ProductCategory, '전체'>>('전공서적');
  const [priceText, setPriceText] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [negotiable, setNegotiable] = useState(true);
  const [condition, setCondition] = useState<ProductCondition>('거의 새것');
  const [zone, setZone] = useState<CampusZoneName>('도서관 앞');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFillTemplate = () => {
    if (!title.trim()) {
      setTitle('기계설계 전공서적 + 요약 필기노트');
    }
    if (!priceText && !isFree) {
      setPriceText('18000');
    }
    setDescription(
      `구매 시기: 지난 학기 개강 직후\n사용 상태: 필기 거의 없이 깨끗합니다.\n희망 거래: 공강 시간 ${zone} 직거래 선호합니다!`
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 2) {
      setErrorMsg('상품 제목을 2글자 이상 입력해 주세요.');
      return;
    }

    const numericPrice = isFree ? 0 : Number(priceText.replace(/\D/g, ''));
    if (!isFree && (!numericPrice || numericPrice <= 0)) {
      setErrorMsg('판매 가격을 입력하거나 무료 나눔을 선택해 주세요.');
      return;
    }

    const trimmedDesc = description.trim();
    if (trimmedDesc.length < 5) {
      setErrorMsg('학우들이 상태를 확인할 수 있도록 간단한 설명을 5자 이상 적어주세요.');
      return;
    }

    const zoneDetailMap: Record<CampusZoneName, string> = {
      '도서관 앞': '정석학술정보관 입구 야외 벤치',
      '7호관 로비': '7호관 1층 중앙 엘리베이터 앞',
      '학생회관': '학생회관 1층 편의점 앞',
      '본관 앞': '본관 정문 시계탑 벤치',
      '4호관 카페': '4호관 1층 카페 앞 테이블',
    };

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      title: trimmedTitle,
      price: numericPrice,
      negotiable: isFree ? false : negotiable,
      category,
      condition,
      status: '판매중',
      zone,
      zoneDetail: zoneDetailMap[zone],
      walkMinutes: 2,
      imageUrl,
      description: trimmedDesc,
      createdAtLabel: '방금 전',
      likesCount: 0,
      viewsCount: 1,
      chatsCount: 0,
      urgencyTag: '방금 등록',
      sellerId: currentUser.id,
      sellerName: currentUser.name,
      sellerDept: currentUser.department,
      sellerYear: currentUser.yearTag,
      sellerTemp: currentUser.mannerTemp,
      sellerResponseMin: currentUser.avgResponseMin,
      sellerTradeCount: currentUser.tradeCount,
    };

    onCreateProduct(newProduct);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Header */}
      <header className="shrink-0 h-13 px-4 border-b border-slate-200/80 flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="text-[13px] font-medium text-slate-500 hover:text-slate-800 py-1.5 px-1"
        >
          취소
        </button>
        <h1 className="text-[15px] font-bold text-slate-900">내 물품 등록하기</h1>
        <button
          type="button"
          onClick={handleFillTemplate}
          className="text-[12px] font-semibold text-[#1D5BD6] hover:text-[#174AB3] py-1.5 px-1 flex items-center gap-1"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>예시 채우기</span>
        </button>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5">
        {/* Photo Upload & Quick Sample Selector */}
        <div>
          <label className="block text-[13px] font-bold text-slate-900 mb-2">
            상품 사진
          </label>
          <div className="flex items-center gap-3">
            <label className="w-20 h-20 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:border-[#1D5BD6] hover:text-[#1D5BD6] transition-colors shrink-0">
              <Camera className="w-5 h-5" />
              <span className="text-[10px] font-semibold mt-1">사진 선택</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>

            <div className="w-20 h-20 rounded-2xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
              <ProductImage src={imageUrl} alt="선택한 상품 이미지" className="w-full h-full" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-semibold text-slate-500 mb-1.5">
                빠른 샘플 사진
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                      imageUrl === preset.url
                        ? 'bg-[#0F2854] text-white border-[#0F2854]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <div>
          <label htmlFor="listing-title" className="block text-[13px] font-bold text-slate-900 mb-1.5">
            글 제목
          </label>
          <input
            id="listing-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="예: 공업수학 10판, 항공과 과잠바 L"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-[14px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6]"
          />
        </div>

        {/* Category */}
        <div>
          <span className="block text-[13px] font-bold text-slate-900 mb-2">
            카테고리
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SELL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                  category === cat
                    ? 'bg-[#0F2854] text-white border-[#0F2854]'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="listing-price" className="text-[13px] font-bold text-slate-900">
              판매 가격 (원)
            </label>
            <button
              type="button"
              onClick={() => {
                setIsFree((prev) => !prev);
                if (!isFree) setPriceText('0');
                else setPriceText('');
              }}
              className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border transition-colors ${
                isFree
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                  : 'bg-slate-50 text-slate-500 border-slate-200'
              }`}
            >
              {isFree ? '무료 나눔 선택됨' : '무료 나눔으로 올리기'}
            </button>
          </div>

          <div className="relative flex items-center">
            <input
              id="listing-price"
              type="text"
              inputMode="numeric"
              disabled={isFree}
              value={
                isFree
                  ? '0'
                  : priceText
                  ? Number(priceText.replace(/\D/g, '')).toLocaleString('ko-KR')
                  : ''
              }
              onChange={(e) => setPriceText(e.target.value.replace(/\D/g, ''))}
              placeholder="가격을 입력해 주세요"
              className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-slate-200 bg-slate-50/70 text-[15px] font-bold font-mono-num text-slate-900 placeholder:text-slate-400 placeholder:font-normal focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6] disabled:opacity-60"
            />
            <span className="absolute right-3.5 text-[13px] font-semibold text-slate-500">
              원
            </span>
          </div>

          {!isFree && (
            <button
              type="button"
              onClick={() => setNegotiable((prev) => !prev)}
              className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-slate-700"
            >
              <span
                className={`w-4 h-4 rounded flex items-center justify-center border ${
                  negotiable
                    ? 'bg-[#1D5BD6] border-[#1D5BD6] text-white'
                    : 'bg-white border-slate-300'
                }`}
              >
                {negotiable && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
              <span>가격 제안(네고) 받기</span>
            </button>
          )}
        </div>

        {/* Condition */}
        <div>
          <span className="block text-[13px] font-bold text-slate-900 mb-2">
            물품 상태
          </span>
          <div className="grid grid-cols-2 gap-2">
            {CONDITIONS.map((cond) => (
              <button
                key={cond}
                type="button"
                onClick={() => setCondition(cond)}
                className={`py-2 px-3 rounded-xl text-[12px] font-semibold border text-center transition-colors ${
                  condition === cond
                    ? 'bg-blue-50 border-[#1D5BD6] text-[#1D5BD6]'
                    : 'bg-white border-slate-200 text-slate-600'
                }`}
              >
                {cond}
              </button>
            ))}
          </div>
        </div>

        {/* Campus Safe Zone */}
        <div>
          <span className="flex items-center gap-1 text-[13px] font-bold text-slate-900 mb-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            교내 희망 안전거래 구역
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ZONES.map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZone(z)}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                  zone === z
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="listing-desc" className="block text-[13px] font-bold text-slate-900 mb-1.5">
            자세한 설명
          </label>
          <textarea
            id="listing-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="전공 수업명, 사용 기간, 흠집 여부, 직거래 가능 시간(공강 시간 등)을 적어주세요."
            className="w-full p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 text-[13px] text-slate-900 placeholder:text-slate-400 leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6] resize-none"
          />
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-[12px] font-medium text-rose-800">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          className="w-full h-12 rounded-xl bg-[#0F2854] hover:bg-[#17366E] active:scale-[0.99] text-white text-[14px] font-bold shadow-sm transition-all"
        >
          인하공전 마켓에 올리기
        </button>
      </form>
    </div>
  );
}
