import { useState, useRef } from 'react';
import {
  ShieldCheck,
  Mail,
  ArrowRight,
  MapPin,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  supabase,
  isSupabaseConfigured,
  formatItcEmail,
  mapAuthErrorToKorean,
} from '../../lib/supabase';

interface OnboardingScreenProps {
  onAuthSuccess: (email: string, isMock: boolean) => void;
  onSkip: () => void;
}

export function OnboardingScreen({ onAuthSuccess, onSkip }: OnboardingScreenProps) {
  const [studentInput, setStudentInput] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [sentEmail, setSentEmail] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const otpInputRef = useRef<HTMLInputElement>(null);

  const previewEmail = studentInput.trim() ? formatItcEmail(studentInput) : '학번@itc.ac.kr';

  const handleSendOtp = async () => {
    setErrorMsg(null);
    setInfoMsg(null);

    const trimmed = studentInput.trim();
    if (!trimmed) {
      setErrorMsg('학번(예: 202312045) 또는 학교 웹메일을 입력해 주세요.');
      return;
    }

    const email = formatItcEmail(trimmed);
    const localPart = email.split('@')[0];
    if (localPart.length < 4) {
      setErrorMsg('올바른 인하공전 학번 또는 웹메일 아이디를 입력해 주세요.');
      return;
    }

    setIsSending(true);
    try {
      if (!supabase || !isSupabaseConfigured()) {
        // Mock fallback mode when Supabase URL/Key is not configured
        await new Promise((resolve) => setTimeout(resolve, 450));
        setSentEmail(email);
        setInfoMsg(`[데모 모드] ${email}로 인증번호가 발송되었습니다. 아무 숫자 6자리(예: 123456)를 입력해 주세요.`);
        setTimeout(() => otpInputRef.current?.focus(), 100);
        return;
      }

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        setErrorMsg(mapAuthErrorToKorean(error.message));
        return;
      }

      setSentEmail(email);
      setInfoMsg(`${email} 메일함으로 6자리 인증번호를 보냈습니다. 스팸함도 함께 확인해 주세요.`);
      setTimeout(() => otpInputRef.current?.focus(), 100);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '네트워크 오류';
      setErrorMsg(mapAuthErrorToKorean(msg));
    } finally {
      setIsSending(false);
    }
  };

  const verifyOtpToken = async (rawToken: string) => {
    const cleanToken = rawToken.replace(/\D/g, '').slice(0, 6);
    if (cleanToken.length !== 6) return;

    const targetEmail = sentEmail || formatItcEmail(studentInput);
    if (!targetEmail || targetEmail === '@itc.ac.kr') {
      setErrorMsg('먼저 상단에서 학번 입력 후 인증번호 받기를 눌러주세요.');
      return;
    }

    setErrorMsg(null);
    setIsVerifying(true);
    try {
      if (!supabase || !isSupabaseConfigured()) {
        await new Promise((resolve) => setTimeout(resolve, 400));
        onAuthSuccess(targetEmail, true);
        return;
      }

      const { data, error } = await supabase.auth.verifyOtp({
        email: targetEmail,
        token: cleanToken,
        type: 'email',
      });

      if (error) {
        setErrorMsg(mapAuthErrorToKorean(error.message));
        return;
      }

      const verifiedEmail = data.user?.email || targetEmail;
      onAuthSuccess(verifiedEmail, false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '네트워크 오류';
      setErrorMsg(mapAuthErrorToKorean(msg));
    } finally {
      setIsVerifying(false);
    }
  };

  const handleOtpChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 6);
    setOtpCode(digitsOnly);
    if (errorMsg) setErrorMsg(null);

    if (digitsOnly.length === 6 && !isVerifying) {
      void verifyOtpToken(digitsOnly);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white overflow-y-auto no-scrollbar">
      {/* Top Hero Header (Inha Navy) */}
      <div className="bg-[#0F2854] text-white px-5 pt-3 pb-7 rounded-b-[28px] shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-white/12 border border-white/15 flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 10L12 4L20 10V19C20 19.5523 19.5523 20 19 20H5C4.44772 20 4 19.5523 4 19V10Z" />
                <path d="M9 20V13H15V20" />
              </svg>
            </div>
            <span className="text-[15px] font-bold tracking-tight">인하공전 마켓</span>
          </div>

          <button
            type="button"
            onClick={onSkip}
            className="min-h-[36px] px-3 rounded-xl bg-white/12 hover:bg-white/20 text-white/95 text-[12px] font-semibold transition-colors whitespace-nowrap"
          >
            건너뛰기(Skip)
          </button>
        </div>

        <h1 className="text-[24px] font-bold leading-[1.3] tracking-tight text-balance">
          우리 학교 재학생끼리
          <br />
          캠퍼스 안에서 안심 직거래
        </h1>
        <p className="mt-2.5 text-[13px] text-blue-100/85 leading-relaxed">
          @itc.ac.kr 웹메일 인증 학우만 참여하는 인하공전 전용 마켓.
          <br />
          택배비·사기 걱정 없이 공강 시간에 바로 만나 거래하세요.
        </p>

        {/* Behavioral Trust Pillars */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          <div className="bg-white/10 rounded-xl px-2.5 py-2.5 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-emerald-300 mb-1" />
            <div className="text-[11px] font-semibold text-white">웹메일 100%</div>
            <div className="text-[10px] text-blue-100/75 mt-0.5">외부인 차단</div>
          </div>
          <div className="bg-white/10 rounded-xl px-2.5 py-2.5 border border-white/10">
            <MapPin className="w-4 h-4 text-sky-300 mb-1" />
            <div className="text-[11px] font-semibold text-white">교내 안전구역</div>
            <div className="text-[10px] text-blue-100/75 mt-0.5">7호관·도서관</div>
          </div>
          <div className="bg-white/10 rounded-xl px-2.5 py-2.5 border border-white/10">
            <Sparkles className="w-4 h-4 text-amber-300 mb-1" />
            <div className="text-[11px] font-semibold text-white">노쇼율 0.8%</div>
            <div className="text-[10px] text-blue-100/75 mt-0.5">매너온도 검증</div>
          </div>
        </div>
      </div>

      {/* OTP Verification Form */}
      <div className="flex-1 px-5 pt-6 pb-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="student-id-input" className="text-[13px] font-bold text-slate-900">
              인하공전 학번 / 학교 웹메일
            </label>
            <span className="text-[11px] font-medium text-[#1D5BD6]">
              자동 도메인 연결
            </span>
          </div>

          <div className="relative flex items-center">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              id="student-id-input"
              type="text"
              inputMode="email"
              autoComplete="email"
              value={studentInput}
              onChange={(e) => {
                setStudentInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="예: 202312045"
              className="w-full h-12 pl-10 pr-28 rounded-xl border border-slate-200 bg-slate-50/70 text-[14px] font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6] focus:border-transparent transition-all"
            />
            <span className="absolute right-3.5 text-[12px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-md pointer-events-none">
              @itc.ac.kr
            </span>
          </div>

          <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 px-0.5">
            <span>발송 주소 미리보기</span>
            <span className="font-mono-num font-semibold text-slate-700 truncate max-w-[200px]">
              {previewEmail}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSendOtp}
            disabled={isSending}
            className="mt-3.5 w-full h-12 rounded-xl bg-[#1D5BD6] hover:bg-[#174AB3] active:scale-[0.99] disabled:opacity-60 text-white font-semibold text-[14px] flex items-center justify-center gap-2 transition-all shadow-sm"
          >
            {isSending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>인증번호 발송 중...</span>
              </>
            ) : (
              <>
                <span>{sentEmail ? '인증번호 다시 받기' : '인증번호 받기'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Info & Error Messages */}
          {infoMsg && (
            <div className="mt-3.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-start gap-2.5 text-[12px] text-emerald-900 leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{infoMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mt-3.5 p-3 rounded-xl bg-rose-50 border border-rose-200/80 flex items-start gap-2.5 text-[12px] text-rose-900 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p>{errorMsg}</p>
                <button
                  type="button"
                  onClick={onSkip}
                  className="mt-1.5 text-[11px] font-bold text-rose-700 underline underline-offset-2"
                >
                  테스트 학번(202312045)으로 바로 체험하기
                </button>
              </div>
            </div>
          )}

          {/* 6-Digit OTP Input Section */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="otp-code-input" className="text-[13px] font-bold text-slate-900">
                6자리 인증번호 입력
              </label>
              <span className="text-[11px] text-slate-500">
                6자리 입력 시 자동 인증
              </span>
            </div>

            <div className="relative">
              <input
                ref={otpInputRef}
                id="otp-code-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otpCode}
                onChange={(e) => handleOtpChange(e.target.value)}
                placeholder="000000"
                className="w-full h-13 px-4 rounded-xl border border-slate-200 bg-slate-50 text-center text-[22px] font-bold tracking-[0.45em] font-mono-num text-[#0F2854] placeholder:text-slate-300 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D5BD6] focus:border-transparent transition-all"
              />
              {isVerifying && (
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                  <Loader2 className="w-5 h-5 animate-spin text-[#1D5BD6]" />
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={otpCode.length !== 6 || isVerifying}
              onClick={() => verifyOtpToken(otpCode)}
              className="mt-3 w-full h-11 rounded-xl bg-[#0F2854] hover:bg-[#17366E] disabled:bg-slate-200 disabled:text-slate-400 text-white text-[13px] font-semibold transition-colors"
            >
              {isVerifying ? '인증번호 확인 중...' : '인증 완료하고 시작하기'}
            </button>
          </div>
        </div>

        {/* Bottom Behavioral Social Proof Note */}
        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <p className="text-[11px] text-slate-500 leading-relaxed">
            학교 웹메일 정보는 재학생 확인용으로만 사용되며,
            <br />
            프로필에는 학과와 입학년도(예: 기계공학과 23학번)만 표시됩니다.
          </p>
        </div>
      </div>
    </div>
  );
}
