import { useState, useRef, useEffect, type FormEvent } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  MapPin,
  Send,
  ShieldCheck,
  CheckCircle2,
  X,
} from 'lucide-react';
import { ProductImage } from '../ProductImage';
import type { CampusZoneName, ChatThread } from '../../types/market';

interface ChatScreenProps {
  threads: ChatThread[];
  activeThreadId: string | null;
  onSelectThread: (threadId: string | null) => void;
  onSendMessage: (threadId: string, text: string) => void;
  onSendMeetup: (
    threadId: string,
    zone: CampusZoneName,
    dateTimeLabel: string
  ) => void;
  onConfirmMeetup: (threadId: string, messageId: string) => void;
}

const QUICK_REPLIES = [
  '지금 7호관 근처에요!',
  '도서관 앞에서 뵐 수 있을까요?',
  '혹시 네고 가능할까요?',
  '계좌이체도 괜찮나요?',
];

const MEETUP_ZONES: CampusZoneName[] = [
  '도서관 앞',
  '7호관 로비',
  '학생회관',
  '본관 앞',
  '4호관 카페',
];

const MEETUP_TIMES = [
  '오늘 오후 3:30 (공강)',
  '오늘 오후 5:10 (하교)',
  '내일 오후 12:20 (점심)',
  '내일 오후 2:00 (수업 전)',
];

export function ChatScreen({
  threads,
  activeThreadId,
  onSelectThread,
  onSendMessage,
  onSendMeetup,
  onConfirmMeetup,
}: ChatScreenProps) {
  const [messageInput, setMessageInput] = useState('');
  const [showMeetupSheet, setShowMeetupSheet] = useState(false);
  const [meetupZone, setMeetupZone] = useState<CampusZoneName>('도서관 앞');
  const [meetupTime, setMeetupTime] = useState(MEETUP_TIMES[0]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;

  useEffect(() => {
    if (activeThread) {
      setMeetupZone(activeThread.partnerZone);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeThread?.id, activeThread?.messages.length]);

  const handleSubmitMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!activeThread || !messageInput.trim()) return;
    onSendMessage(activeThread.id, messageInput.trim());
    setMessageInput('');
  };

  const handleSendMeetupProposal = () => {
    if (!activeThread) return;
    onSendMeetup(activeThread.id, meetupZone, meetupTime);
    setShowMeetupSheet(false);
  };

  // Chat Thread List View
  if (!activeThread) {
    return (
      <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
        <header className="shrink-0 bg-white border-b border-slate-200/80 px-4 py-3.5">
          <h1 className="text-[17px] font-bold text-slate-900 tracking-tight">
            1:1 교내 채팅
          </h1>
          <p className="text-[11px] text-slate-500 mt-0.5">
            학우와 직접 안전거래 장소와 공강 약속 시간을 잡아보세요
          </p>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-slate-100 bg-white">
          {threads.length === 0 ? (
            <div className="py-16 px-4 text-center text-[13px] text-slate-500">
              아직 진행 중인 대화가 없습니다. 관심 있는 물품에서 채팅을 시작해 보세요!
            </div>
          ) : (
            threads.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className="w-full text-left px-4 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="relative w-12 h-12 rounded-full bg-[#0F2854] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                  {thread.partnerName.slice(0, 1)}
                  {thread.unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white font-mono-num">
                      {thread.unreadCount}
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[14px] font-bold text-slate-900 truncate">
                        {thread.partnerName}
                      </span>
                      <span className="text-[11px] font-medium text-[#1D5BD6] truncate">
                        {thread.partnerDept} {thread.partnerYear}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {thread.lastTime}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-600 truncate mt-1">
                    {thread.lastMessage}
                  </p>
                </div>

                <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/70">
                  <ProductImage
                    src={thread.productImage}
                    alt={thread.productTitle}
                    className="w-full h-full"
                  />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    );
  }

  // Active Chat Room View
  return (
    <div className="relative flex-1 flex flex-col min-h-0 bg-[#F8FAFC]">
      {/* Chat Header */}
      <header className="shrink-0 bg-white border-b border-slate-200/80 px-3 py-2.5 flex items-center justify-between gap-2 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => onSelectThread(null)}
            className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 shrink-0"
            aria-label="채팅 목록으로"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-bold text-slate-900 truncate">
                {activeThread.partnerName}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1D5BD6] shrink-0 tabular-nums">
                <ShieldCheck className="w-3.5 h-3.5" />
                {activeThread.partnerTemp.toFixed(1)}°C
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate">
              {activeThread.partnerDept} {activeThread.partnerYear} · 웹메일 인증됨
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowMeetupSheet(true)}
          className="shrink-0 px-3 py-1.5 rounded-xl bg-[#0F2854] hover:bg-[#17366E] text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
        >
          <CalendarClock className="w-3.5 h-3.5" />
          <span>약속 잡기</span>
        </button>
      </header>

      {/* Linked Product Bar */}
      <div className="shrink-0 bg-white border-b border-slate-100 px-4 py-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-slate-100">
          <ProductImage
            src={activeThread.productImage}
            alt={activeThread.productTitle}
            className="w-full h-full"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-[#1D5BD6] shrink-0">
              {activeThread.productStatus}
            </span>
            <span className="text-[12px] font-semibold text-slate-800 truncate">
              {activeThread.productTitle}
            </span>
          </div>
          <div className="text-[13px] font-bold text-slate-900 tabular-nums">
            {activeThread.productPrice === 0
              ? '무료 나눔'
              : `${activeThread.productPrice.toLocaleString('ko-KR')}원`}
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        <div className="text-center">
          <span className="inline-block text-[11px] text-slate-500 bg-white border border-slate-200/70 rounded-xl px-3 py-1.5">
            인하공전 안전거래 구역(도서관·7호관 등)에서 직거래를 권장합니다
          </span>
        </div>

        {activeThread.messages.map((msg) => {
          if (msg.meetup) {
            const confirmed = msg.meetup.status === '약속확정';
            return (
              <div key={msg.id} className="flex justify-center my-2">
                <div className="w-full max-w-[300px] bg-white rounded-2xl border border-slate-200 shadow-sm p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#0F2854] flex items-center gap-1">
                      <CalendarClock className="w-4 h-4 text-[#1D5BD6]" />
                      교내 직거래 약속
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        confirmed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {msg.meetup.status}
                    </span>
                  </div>

                  <div className="mt-2.5 space-y-1 text-[12px] text-slate-700">
                    <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>
                        {msg.meetup.zone} ({msg.meetup.zoneDetail})
                      </span>
                    </div>
                    <div className="pl-5 text-slate-600">{msg.meetup.dateTimeLabel}</div>
                  </div>

                  {!confirmed ? (
                    <button
                      type="button"
                      onClick={() => onConfirmMeetup(activeThread.id, msg.id)}
                      className="mt-3 w-full h-9 rounded-xl bg-[#1D5BD6] hover:bg-[#174AB3] text-white text-[12px] font-bold transition-colors"
                    >
                      약속 확정하기
                    </button>
                  ) : (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>캘린더에 등록되었습니다 (노쇼 방지 알림 ON)</span>
                    </div>
                  )}
                </div>
              </div>
            );
          }

          const isMe = msg.sender === 'me';
          return (
            <div
              key={msg.id}
              className={`flex items-end gap-1.5 ${
                isMe ? 'justify-end' : 'justify-start'
              }`}
            >
              {isMe && (
                <span className="text-[10px] text-slate-400 shrink-0 mb-0.5">
                  {msg.timestamp}
                </span>
              )}
              <div
                className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed ${
                  isMe
                    ? 'bg-[#1D5BD6] text-white rounded-br-sm'
                    : 'bg-white border border-slate-200/80 text-slate-800 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
              {!isMe && (
                <span className="text-[10px] text-slate-400 shrink-0 mb-0.5">
                  {msg.timestamp}
                </span>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Replies & Input Bar */}
      <div className="shrink-0 bg-white border-t border-slate-200/80 pt-2 pb-2.5 px-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2">
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              type="button"
              onClick={() => onSendMessage(activeThread.id, reply)}
              className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-medium text-slate-700 whitespace-nowrap shrink-0 transition-colors"
            >
              {reply}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmitMessage} className="flex items-center gap-2">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="메시지를 입력하세요..."
            className="flex-1 h-10 px-3.5 rounded-xl bg-slate-100 text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6]"
          />
          <button
            type="submit"
            disabled={!messageInput.trim()}
            className="w-10 h-10 rounded-xl bg-[#0F2854] hover:bg-[#17366E] disabled:bg-slate-200 text-white flex items-center justify-center shrink-0 transition-colors"
            aria-label="메시지 보내기"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Meetup Scheduler Bottom Sheet */}
      {showMeetupSheet && (
        <div className="absolute inset-0 z-30 bg-slate-900/45 backdrop-blur-[1px] flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-slate-900">
                교내 안전거래 약속 잡기
              </h2>
              <button
                type="button"
                onClick={() => setShowMeetupSheet(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
                aria-label="닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="block text-[12px] font-bold text-slate-700 mb-2">
                만날 캠퍼스 구역
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MEETUP_ZONES.map((z) => (
                  <button
                    key={z}
                    type="button"
                    onClick={() => setMeetupZone(z)}
                    className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                      meetupZone === z
                        ? 'bg-[#0F2854] text-white border-[#0F2854]'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[12px] font-bold text-slate-700 mb-2">
                약속 시간 (공강/점심 추천)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {MEETUP_TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMeetupTime(t)}
                    className={`py-2 px-2.5 rounded-xl text-[12px] font-semibold border transition-colors ${
                      meetupTime === t
                        ? 'bg-blue-50 border-[#1D5BD6] text-[#1D5BD6]'
                        : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleSendMeetupProposal}
              className="w-full h-12 rounded-xl bg-[#1D5BD6] hover:bg-[#174AB3] text-white text-[14px] font-bold transition-colors"
            >
              약속 제안 카드 보내기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
