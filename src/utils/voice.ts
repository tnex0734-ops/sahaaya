import type { Language } from '../types/sahaaya';

const LANG_BCP47: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
};

export function isSpeechSynthesisAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakAloud(text: string, lang: Language): void {
  if (!isSpeechSynthesisAvailable()) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = LANG_BCP47[lang];
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {
    // Graceful no-op when restricted
  }
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisAvailable()) {
    window.speechSynthesis.cancel();
  }
}

export type VoiceIntent =
  'send_sos' | 'help_someone' | 'call_112' | 'road' | 'chest' | 'not_sure' | 'none';

export function matchVoiceIntent(transcript: string): VoiceIntent {
  const s = transcript.toLowerCase().trim();
  if (!s) return 'none';
  if (/\b(sos|emergency|help me)\b/.test(s) || s.includes('बचाओ')) return 'send_sos';
  if (/\b(someone|bystander|stranger|other)\b/.test(s)) return 'help_someone';
  if (s.includes('112') || /\b(call|ambulance)\b/.test(s)) return 'call_112';
  if (/\b(road|accident|crash|bleeding)\b/.test(s)) return 'road';
  if (/\b(chest|heart|breath)\b/.test(s)) return 'chest';
  if (/\b(not sure|unsure|skip)\b/.test(s)) return 'not_sure';
  return 'none';
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export function getSpeechRecognition(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
