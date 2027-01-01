// Utility for High-Quality Native Chinese Mandarin Pronunciation
// Supports both Studio Native Mandarin (Youdao Engine) and optimized Web Speech API (zh-CN)

export type AudioEngineType = 'studio' | 'browser';

let currentAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
const listeners = new Set<(isPlaying: boolean, text: string | null) => void>();

function notifyListeners(isPlaying: boolean, text: string | null) {
  listeners.forEach((listener) => listener(isPlaying, text));
}

export function subscribeAudioState(callback: (isPlaying: boolean, text: string | null) => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

/**
 * Clean Chinese text before passing to speech engines.
 * Removes parenthesized notes, POS tags like （动）, （名）, slashes, and secondary variants.
 */
export function cleanChineseTextForSpeech(rawText: string): string {
  if (!rawText) return '';
  let cleaned = rawText.trim();

  // Handle slash/pipe variants: e.g. "爸爸｜爸" -> "爸爸", "有时候/有时" -> "有时候", "零|0" -> "零"
  if (cleaned.includes('｜')) {
    cleaned = cleaned.split('｜')[0].trim();
  } else if (cleaned.includes('|')) {
    cleaned = cleaned.split('|')[0].trim();
  } else if (cleaned.includes('/')) {
    cleaned = cleaned.split('/')[0].trim();
  }

  // Remove fullwidth and halfwidth parentheses and brackets and their contents:
  // e.g. "关（动）" -> "关", "站（名）" -> "站", "第（第二）" -> "第", "子（桌子）" -> "子"
  cleaned = cleaned.replace(/（[^）]*）/g, '');
  cleaned = cleaned.replace(/\([^)]*\)/g, '');
  cleaned = cleaned.replace(/\[[^\]]*\]/g, '');

  // Remove stray punctuation delimiters at start/end
  cleaned = cleaned.replace(/^[、，,.\s]+|[、，,.\s]+$/g, '').trim();

  return cleaned || rawText.trim();
}

// Stored preferences
const SPEED_KEY = 'hsk_audio_speed';
const ENGINE_KEY = 'hsk_audio_engine';

export function getStoredSpeechSpeed(): number {
  if (typeof window === 'undefined') return 1.0;
  const stored = localStorage.getItem(SPEED_KEY);
  if (!stored) return 1.0;
  const num = parseFloat(stored);
  return isNaN(num) || num <= 0 ? 1.0 : num;
}

export function setStoredSpeechSpeed(speed: number): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SPEED_KEY, speed.toString());
}

export function getStoredAudioEngine(): AudioEngineType {
  if (typeof window === 'undefined') return 'studio';
  const stored = localStorage.getItem(ENGINE_KEY);
  return stored === 'browser' ? 'browser' : 'studio';
}

export function setStoredAudioEngine(engine: AudioEngineType): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ENGINE_KEY, engine);
}

/**
 * Stop any ongoing audio playback immediately
 */
export function stopChineseAudio(): void {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.src = '';
    } catch {
      // ignore
    }
    currentAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }

  activeUtterance = null;
  notifyListeners(false, null);
}

/**
 * Find the most standard Chinese Mandarin voice from available browser voices.
 * Prioritizes standard Mainland Mandarin (zh-CN, cmn-Hans-CN) and high-quality neural voices
 * while strictly avoiding Cantonese (zh-HK, yue).
 */
export function getBestMandarinVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }

  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  // Filter out Cantonese explicitly
  const mandarinCandidates = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase().replace('_', '-');
    const name = (v.name || '').toLowerCase();
    if (lang.includes('hk') || lang.includes('yue') || name.includes('cantonese') || name.includes('hong kong')) {
      return false;
    }
    return lang.startsWith('zh') || lang.startsWith('cmn') || name.includes('chinese') || name.includes('mandarin') || name.includes('普通话');
  });

  if (mandarinCandidates.length === 0) {
    // fallback to any zh voice
    return voices.find((v) => (v.lang || '').toLowerCase().startsWith('zh')) || null;
  }

  // Priority keywords for natural standard Chinese voices
  const highQualityKeywords = ['xiaoxiao', 'yunxi', 'yunjian', 'huihui', 'yaoyao', 'kangkang', 'ting-ting', 'sin-ji', '普通话', 'mandarin', 'google 普通话'];

  for (const kw of highQualityKeywords) {
    const match = mandarinCandidates.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  // Next prioritize zh-CN
  const zhCN = mandarinCandidates.find((v) => (v.lang || '').toLowerCase().replace('_', '-') === 'zh-cn');
  if (zhCN) return zhCN;

  return mandarinCandidates[0];
}

export interface PlayOptions {
  speed?: number;
  engine?: AudioEngineType;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (err?: any) => void;
}

/**
 * Play authentic standard Chinese Mandarin audio for a word, phrase, or sentence.
 * Dual-engine: Studio Native Audio (Youdao) -> Instant fallback to Browser SpeechSynthesis (zh-CN).
 */
export function playChineseAudio(rawText: string, options?: PlayOptions): Promise<void> {
  return new Promise((resolve) => {
    const textToSpeak = cleanChineseTextForSpeech(rawText);
    if (!textToSpeak) {
      resolve();
      return;
    }

    // Stop current speech/audio
    stopChineseAudio();

    const speed = options?.speed ?? getStoredSpeechSpeed();
    const preferredEngine = options?.engine ?? getStoredAudioEngine();

    notifyListeners(true, textToSpeak);
    options?.onStart?.();

    const finish = () => {
      notifyListeners(false, null);
      options?.onEnd?.();
      resolve();
    };

    const playWithBrowserTTS = () => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        finish();
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = 'zh-CN';
        // Speed adjustment for learner clarity
        utterance.rate = Math.max(0.5, Math.min(1.5, speed * 0.88));
        utterance.pitch = 1.0;

        const bestVoice = getBestMandarinVoice();
        if (bestVoice) {
          utterance.voice = bestVoice;
        }

        utterance.onend = () => {
          activeUtterance = null;
          finish();
        };

        utterance.onerror = (e) => {
          activeUtterance = null;
          finish();
        };

        activeUtterance = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (err) {
        finish();
      }
    };

    if (preferredEngine === 'browser') {
      playWithBrowserTTS();
      return;
    }

    // Try Studio Native Audio (Youdao DictVoice Standard Mandarin)
    try {
      const audioUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(textToSpeak)}&le=zh`;
      const audio = new Audio(audioUrl);
      currentAudio = audio;
      audio.playbackRate = Math.max(0.6, Math.min(1.5, speed));

      let hasEndedOrFailed = false;

      audio.onended = () => {
        if (!hasEndedOrFailed) {
          hasEndedOrFailed = true;
          currentAudio = null;
          finish();
        }
      };

      audio.onerror = () => {
        if (!hasEndedOrFailed) {
          hasEndedOrFailed = true;
          currentAudio = null;
          // Fallback seamlessly to Browser Speech Synthesis
          playWithBrowserTTS();
        }
      };

      // Play audio
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          if (!hasEndedOrFailed) {
            hasEndedOrFailed = true;
            currentAudio = null;
            // Autoplay policy or network issue: fall back to speech synthesis
            playWithBrowserTTS();
          }
        });
      }
    } catch {
      playWithBrowserTTS();
    }
  });
}
