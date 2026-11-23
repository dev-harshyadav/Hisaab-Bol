// Web Speech API integration for Hisaab Bol (Speech Recognition + Speech Synthesis)

export interface SpeechRecognitionResultPayload {
  transcript: string;
  isFinal: boolean;
  confidence: number;
}

class SpeechService {
  private recognition: any = null;
  private isListening = false;
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'hi-IN'; // Default to Indian Hindi/Hinglish
        this.recognition.maxAlternatives = 1;
      }

      if ('speechSynthesis' in window) {
        this.synth = window.speechSynthesis;
        this.loadVoices();
        if (this.synth.onvoiceschanged !== undefined) {
          this.synth.onvoiceschanged = () => this.loadVoices();
        }
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  public hasSpeechRecognition(): boolean {
    return !!this.recognition;
  }

  public hasSpeechSynthesis(): boolean {
    return !!this.synth;
  }

  public startListening(
    onResult: (payload: SpeechRecognitionResultPayload) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ): boolean {
    if (!this.recognition) {
      onError('Browser does not support Web Speech Recognition.');
      return false;
    }

    if (this.isListening) {
      try {
        this.recognition.stop();
      } catch {}
    }

    try {
      this.isListening = true;

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';
        let confidence = 0.9;

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            finalTranscript += res[0].transcript;
            confidence = res[0].confidence || 0.95;
          } else {
            interimTranscript += res[0].transcript;
          }
        }

        const text = finalTranscript || interimTranscript;
        if (text) {
          onResult({
            transcript: text,
            isFinal: !!finalTranscript,
            confidence,
          });
        }
      };

      this.recognition.onerror = (event: any) => {
        console.warn('SpeechRecognition error:', event.error);
        this.isListening = false;
        onError(event.error);
      };

      this.recognition.onend = () => {
        this.isListening = false;
        onEnd();
      };

      this.recognition.start();
      return true;
    } catch (e: any) {
      this.isListening = false;
      onError(e.message || 'Microphone activation failed');
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {}
      this.isListening = false;
    }
  }

  /**
   * Reads text aloud using speech synthesis in Hindi or Indian English
   */
  public speak(
    text: string,
    options: {
      onStart?: () => void;
      onEnd?: () => void;
      rate?: number;
      pitch?: number;
      lang?: string;
    } = {}
  ): boolean {
    if (!this.synth) {
      options.onEnd?.();
      return false;
    }

    try {
      // Cancel ongoing utterances
      this.synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 0.95; // Slightly slower for crisp worker comprehension
      utterance.pitch = options.pitch || 1.0;

      // Find an Indian voice if available (hi-IN or en-IN)
      if (this.voices.length === 0) {
        this.loadVoices();
      }

      const preferredLang = options.lang || 'hi-IN';
      const voice =
        this.voices.find(v => v.lang === preferredLang) ||
        this.voices.find(v => v.lang.startsWith('hi')) ||
        this.voices.find(v => v.lang === 'en-IN') ||
        this.voices.find(v => v.lang.includes('IN')) ||
        this.voices.find(v => v.default) ||
        this.voices[0];

      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang;
      } else {
        utterance.lang = preferredLang;
      }

      utterance.onstart = () => {
        options.onStart?.();
      };

      utterance.onend = () => {
        options.onEnd?.();
      };

      utterance.onerror = (e) => {
        console.warn('TTS error', e);
        options.onEnd?.();
      };

      this.synth.speak(utterance);
      return true;
    } catch (e) {
      console.warn('Speech synthesis failed', e);
      options.onEnd?.();
      return false;
    }
  }

  public cancelSpeech() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const speechService = new SpeechService();

