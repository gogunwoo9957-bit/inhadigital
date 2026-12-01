import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Eye,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { ProductImage } from '../ProductImage';
import type { Product } from '../../types/market';

interface ProductDetailScreenProps {
  product: Product;
  isLiked: boolean;
  onBack: () => void;
  onToggleLike: (productId: string) => void;
  onStartChat: (product: Product) => void;
  onShare: (product: Product) => void;
}

export function ProductDetailScreen({
  product,
  isLiked,
  onBack,
  onToggleLike,
  onStartChat,
  onShare,
}: ProductDetailScreenProps) {
  const tempPercent = Math.min(100, Math.max(20, ((product.sellerTemp - 30) / 20) * 100));

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Top Bar */}
      <header className="shrink-0 h-12 px-3 flex items-center justify-between border-b border-slate-100 bg-white z-20">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-800 hover:bg-slate-100"
          aria-label="뒤로 가기"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-[14px] font-bold text-slate-900 truncate px-2">
          상품 상세
        </span>
        <button
          type="button"
          onClick={() => onShare(product)}
          className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100"
          aria-label="공유하기"
        >
          <Share2 className="w-4.5 h-4.5" />
        </button>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* Product Image */}
        <div className="relative aspect-[4/3] w-full bg-slate-100">
          <ProductImage
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full"
          />
          <div className="absolute bottom-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg">
            상태: {product.condition}
          </div>
          {product.status !== '판매중' && (
            <div className="absolute top-3 left-3 bg-[#0F2854]/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
              {product.status}
            </div>
          )}
        </div>

        {/* Seller Trust Profile Card */}
        <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#0F2854] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
              {product.sellerName.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[14px] font-bold text-slate-900 truncate">
                  {product.sellerName}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1D5BD6]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  웹메일 인증
                </span>
              </div>
              <div className="text-[12px] text-slate-500 mt-0.5 truncate">
                {product.sellerDept} {product.sellerYear} · 직거래{' '}
                <span className="tabular-nums font-medium text-slate-700">
                  {product.sellerTradeCount}회
                </span>
              </div>
            </div>
          </div>

          {/* Behavioral Manner Temperature */}
          <div className="shrink-0 text-right">
            <div className="text-[13px] font-bold text-[#1D5BD6] tabular-nums">
              {product.sellerTemp.toFixed(1)}°C
            </div>
            <div className="w-16 h-1.5 rounded-full bg-slate-100 mt-1 overflow-hidden ml-auto">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-500"
                style={{ width: `${tempPercent}%` }}
              />
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
              평균 {product.sellerResponseMin}분 응답
            </div>
          </div>
        </div>

        {/* Main Title & Description */}
        <div className="px-4 pt-4 pb-5">
          <div className="flex items-center gap-1.5 text-[12px] text-slate-500">
            <span className="font-medium text-slate-700">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.createdAtLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Eye className="w-3.5 h-3.5" />
              {product.viewsCount}
            </span>
          </div>

          <h1 className="mt-1.5 text-[19px] font-bold text-slate-900 leading-snug">
            {product.title}
          </h1>

          {/* Behavioral Scarcity / Interest Nudge */}
          <div className="mt-3 flex items-center gap-2 text-[12px] text-amber-800 bg-amber-50/90 border border-amber-200/70 rounded-xl px-3 py-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              재학생 <strong className="tabular-nums">{product.likesCount + (isLiked ? 1 : 0)}명</strong>이 관심 등록했고,{' '}
              <strong className="tabular-nums">{product.chatsCount}건</strong>의 채팅이 진행 중입니다.
            </span>
          </div>

          <p className="mt-4 text-[14px] text-slate-700 leading-[1.65] whitespace-pre-line">
            {product.description}
          </p>

          {/* Campus Safe Trade Zone Card */}
          <div className="mt-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span className="text-[13px] font-bold text-slate-900">
                  교내 안전거래 희망 장소
                </span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 tabular-nums">
                도보 {product.walkMinutes}분
              </span>
            </div>
            <p className="mt-1.5 text-[13px] font-semibold text-[#0F2854]">
              {product.zone} ({product.zoneDetail})
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                CCTV 안전구역
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#1D5BD6]" />
                공강 시간 직거래 추천
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="shrink-0 bg-white border-t border-slate-200/80 px-4 py-3 flex items-center gap-3 z-20">
        <button
          type="button"
          onClick={() => onToggleLike(product.id)}
          className="min-h-[46px] min-w-[46px] rounded-xl border border-slate-200 flex items-center justify-center hover:bg-slate-50 active:scale-95 transition-all"
          aria-label={isLiked ? '관심 해제' : '관심 등록'}
        >
          <Heart
            className={`w-5 h-5 ${
              isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-500'
            }`}
          />
        </button>

        <div className="flex-1 min-w-0">
          <div className="text-[17px] font-extrabold text-slate-900 tabular-nums truncate">
            {product.price === 0
              ? '무료 나눔'
              : `${product.price.toLocaleString('ko-KR')}원`}
          </div>
          <div className="text-[11px] font-medium text-slate-500">
            {product.negotiable ? '가격 제안 가능' : '가격 제안 불가'}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onStartChat(product)}
          className="h-12 px-5 rounded-xl bg-[#1D5BD6] hover:bg-[#174AB3] active:scale-[0.98] text-white text-[14px] font-bold flex items-center gap-1.5 transition-all shadow-sm shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          <span>채팅하기</span>
        </button>
      </div>
    </div>
  );
}
