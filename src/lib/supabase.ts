import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mnwulxckoelhpomamaov.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_ltJthV1Ng0vf2PMp_a3c7A_4rvlRV29';

export const isSupabaseConfigured = (): boolean => {
  const url = String(SUPABASE_URL).trim();
  const key = String(SUPABASE_ANON_KEY).trim();
  return (
    Boolean(url) &&
    Boolean(key) &&
    !url.includes('YOUR_SUPABASE_URL') &&
    !key.includes('YOUR_SUPABASE_ANON_KEY') &&
    url.startsWith('http')
  );
};

let supabaseInstance: SupabaseClient | null = null;

try {
  if (isSupabaseConfigured()) {
    supabaseInstance = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
} catch {
  supabaseInstance = null;
}

export const supabase = supabaseInstance;

export function formatItcEmail(input: string): string {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return '';
  if (trimmed.endsWith('@itc.ac.kr')) {
    return trimmed;
  }
  const localPart = trimmed.split('@')[0];
  return `${localPart}@itc.ac.kr`;
}

export function mapAuthErrorToKorean(errorMessage: string): string {
  const lower = errorMessage.toLowerCase();
  if (lower.includes('rate limit') || lower.includes('too many requests') || lower.includes('429') || lower.includes('security purposes')) {
    return '이메일 발송 한도를 초과했습니다. 잠시 후(약 1분 뒤) 다시 시도하거나 상단의 건너뛰기(Skip)로 체험해 주세요.';
  }
  if (lower.includes('invalid') && lower.includes('otp') || lower.includes('token')) {
    return '인증번호 6자리가 올바르지 않거나 만료되었습니다. 메일함을 다시 확인해 주세요.';
  }
  if (lower.includes('expired')) {
    return '인증번호 유효시간이 만료되었습니다. 인증번호 받기를 다시 눌러주세요.';
  }
  if (lower.includes('network') || lower.includes('fetch') || lower.includes('failed to fetch')) {
    return '네트워크 연결이 원활하지 않습니다. Wi-Fi 또는 모바일 데이터를 확인한 뒤 다시 시도해 주세요.';
  }
  if (lower.includes('signups not allowed') || lower.includes('not allowed')) {
    return '현재 학교 웹메일 신규 가입이 제한되어 있습니다. 우측 상단 건너뛰기(Skip)를 눌러 바로 둘러보세요.';
  }
  return `인증 처리 중 문제가 발생했습니다. (${errorMessage})`;
}
