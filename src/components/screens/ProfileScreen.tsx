import { useState } from 'react';
import {
  ShieldCheck,
  Award,
  LogOut,
  Heart,
  Package,
  MessageSquareHeart,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { PEER_REVIEWS } from '../../data/mockData';
import { ProductImage } from '../ProductImage';
import type { Product, ProductStatus, StudentProfile } from '../../types/market';

interface ProfileScreenProps {
  student: StudentProfile;
  myProducts: Product[];
  likedProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onUpdateStatus: (productId: string, status: ProductStatus) => void;
  onLogout: () => void;
}

type ProfileTab = 'listings' | 'likes' | 'reviews';

export function ProfileScreen({
  student,
  myProducts,
  likedProducts,
  onSelectProduct,
  onUpdateStatus,
  onLogout,
}: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('listings');

  const tempPercent = Math.min(100, Math.max(20, ((student.mannerTemp - 30) / 20) * 100));

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Header */}
      <header className="shrink-0 bg-white border-b border-slate-200/80 px-4 py-3.5 flex items-center justify-between">
        <h1 className="text-[17px] font-bold text-slate-900 tracking-tight">
          나의 학생 프로필
        </h1>
        <button
          type="button"
          onClick={onLogout}
          className="text-[12px] font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1 py-1 px-2 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>로그아웃</span>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        {/* Verified Student Identity Card */}
        <div className="mx-4 mt-3.5 bg-[#0F2854] text-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-[20px] font-extrabold shrink-0">
              {student.name.slice(0, 1)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[16px] font-bold truncate">{student.name}</span>
                <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-300 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  재학생 인증
                </span>
              </div>
              <div className="text-[12px] text-blue-100/90 mt-0.5">
                {student.department} · {student.yearTag}
              </div>
              <div className="text-[11px] font-mono-num text-blue-200/80 mt-0.5 truncate">
                {student.email}
              </div>
            </div>
          </div>

          {/* Behavioral Manner Temperature Meter */}
          <div className="mt-4 pt-3.5 border-t border-white/15">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-blue-100/90 font-medium">캠퍼스 매너온도</span>
              <span className="text-[15px] font-extrabold text-emerald-300 tabular-nums">
                {student.mannerTemp.toFixed(1)}°C
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/15 mt-1.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                style={{ width: `${tempPercent}%` }}
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="bg-white/10 rounded-xl py-2 px-1">
                <div className="text-[13px] font-bold tabular-nums">{student.responseRate}%</div>
                <div className="text-[10px] text-blue-100/75 mt-0.5">응답률</div>
              </div>
              <div className="bg-white/10 rounded-xl py-2 px-1">
                <div className="text-[13px] font-bold tabular-nums">{student.retradeRate}%</div>
                <div className="text-[10px] text-blue-100/75 mt-0.5">재거래 희망</div>
              </div>
              <div className="bg-white/10 rounded-xl py-2 px-1">
                <div className="text-[13px] font-bold tabular-nums">{student.noShowCount}회</div>
                <div className="text-[10px] text-blue-100/75 mt-0.5">약속 노쇼</div>
              </div>
            </div>
          </div>
        </div>

        {/* Earned Trust Badges */}
        <div className="mx-4 mt-3 bg-white rounded-2xl border border-slate-200/80 p-3.5">
          <div className="flex items-center gap-1.5 text-[13px] font-bold text-slate-900 mb-2.5">
            <Award className="w-4 h-4 text-[#1D5BD6]" />
            <span>획득한 신뢰 활동 배지</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {student.badges.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700 bg-slate-50 border border-slate-200/70 rounded-xl px-2.5 py-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="truncate">{badge}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Sub Tabs */}
        <div className="mx-4 mt-4 bg-slate-200/70 p-1 rounded-xl grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('listings')}
            className={`py-2 rounded-lg text-[12px] font-bold flex items-center justify-center gap-1 transition-colors ${
              activeTab === 'listings'
                ? 'bg-white text-[#0F2854] shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>판매 ({myProducts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('likes')}
            className={`py-2 rounded-lg text-[12px] font-bold flex items-center justify-center gap-1 transition-colors ${
              activeTab === 'likes'
                ? 'bg-white text-[#0F2854] shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>관심 ({likedProducts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`py-2 rounded-lg text-[12px] font-bold flex items-center justify-center gap-1 transition-colors ${
              activeTab === 'reviews'
                ? 'bg-white text-[#0F2854] shadow-sm'
                : 'text-slate-600'
            }`}
          >
            <MessageSquareHeart className="w-3.5 h-3.5" />
            <span>후기 ({PEER_REVIEWS.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="px-4 mt-3 space-y-2.5">
          {activeTab === 'listings' && (
            <>
              {myProducts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200/80 py-10 px-4 text-center text-[13px] text-slate-500">
                  아직 등록한 물품이 없습니다. 하단 + 등록 탭에서 물품을 올려보세요!
                </div>
              ) : (
                myProducts.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-slate-200/80 p-3 space-y-2.5"
                  >
                    <div
                      onClick={() => onSelectProduct(item)}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <div className="w-15 h-15 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                        <ProductImage
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-semibold text-slate-900 truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {item.zone} · {item.createdAtLabel}
                        </div>
                        <div className="text-[14px] font-bold text-slate-900 tabular-nums mt-1">
                          {item.price === 0
                            ? '나눔'
                            : `${item.price.toLocaleString('ko-KR')}원`}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5">
                      {(['판매중', '예약중', '거래완료'] as ProductStatus[]).map(
                        (st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => onUpdateStatus(item.id, st)}
                            className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                              item.status === st
                                ? 'bg-[#0F2854] text-white border-[#0F2854]'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {st}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          {activeTab === 'likes' && (
            <>
              {likedProducts.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200/80 py-10 px-4 text-center text-[13px] text-slate-500">
                  찜한 상품이 없습니다. 홈 피드에서 하트를 눌러 저장해 보세요!
                </div>
              ) : (
                likedProducts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200/80 p-3 flex items-center gap-3 hover:border-blue-300 transition-colors"
                  >
                    <div className="w-15 h-15 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                      <ProductImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-semibold text-[#1D5BD6]">
                        {item.sellerDept} {item.sellerYear}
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
                ))
              )}
            </>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-2.5">
              {PEER_REVIEWS.map((rev) => (
                <div
                  key={rev.id}
                  className="bg-white rounded-2xl border border-slate-200/80 p-3.5"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-bold text-[#0F2854]">{rev.reviewer}</span>
                    <span className="text-[11px] text-slate-400">{rev.date}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] text-slate-700 leading-relaxed">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
