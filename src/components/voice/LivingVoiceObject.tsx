// Living Voice Object - An organic, interactive acoustic visualization for Hisaab Bol
// Inspired by the craft and fluidity of Wispr Flow, custom-crafted for Indian voice trade agreements.
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Volume2, Sparkles, Radio } from 'lucide-react';

interface LivingVoiceObjectProps {
  isListening: boolean;
  isSimulated?: boolean;
  mode?: 'hero' | 'studio' | 'compact';
  onToggleRecord?: () => void;
  statusLabel?: string;
  transcriptPreview?: string;
}

export const LivingVoiceObject: React.FC<LivingVoiceObjectProps> = ({
  isListening,
  isSimulated = false,
  mode = 'hero',
  onToggleRecord,
  statusLabel,
  transcriptPreview,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const [phase, setPhase] = useState(0);

  // Organic Canvas Waveform Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let localPhase = 0;

    const render = () => {
      localPhase += isListening ? 0.08 : 0.02;
      setPhase(localPhase);

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const baseRadius = mode === 'studio' ? 68 : mode === 'hero' ? 58 : 36;

      // Draw multi-layered organic morphing liquid rings
      const layers = isListening ? 4 : 2;

      for (let layer = 0; layer < layers; layer++) {
        ctx.beginPath();
        const layerPhaseOffset = (layer * Math.PI) / 3;
        const layerScale = 1 + layer * 0.18;
        const amplitude = isListening ? 14 + layer * 4 : 3;

        const points = 32;
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const wave =
            Math.sin(angle * 4 + localPhase * 1.5 + layerPhaseOffset) * amplitude +
            Math.cos(angle * 3 - localPhase) * (amplitude * 0.5);

          const r = baseRadius * layerScale + wave;
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();

        // Color grading
        if (isListening) {
          const grad = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, baseRadius * 1.8);
          if (layer === 0) {
            grad.addColorStop(0, 'rgba(232, 89, 12, 0.45)');
            grad.addColorStop(1, 'rgba(232, 89, 12, 0.02)');
          } else if (layer === 1) {
            grad.addColorStop(0, 'rgba(42, 92, 71, 0.35)');
            grad.addColorStop(1, 'rgba(13, 32, 24, 0.0)');
          } else {
            grad.addColorStop(0, 'rgba(250, 122, 43, 0.25)');
            grad.addColorStop(1, 'transparent');
          }
          ctx.fillStyle = grad;
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(232, 89, 12, ${0.18 - layer * 0.06})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isListening, mode]);

  const sizeClasses =
    mode === 'studio'
      ? 'w-64 h-64 sm:w-80 sm:h-80'
      : mode === 'hero'
      ? 'w-52 h-52 sm:w-64 sm:h-64'
      : 'w-32 h-32';

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Outer ambient glow */}
      <motion.div
        animate={{
          scale: isListening ? [1, 1.25, 1.1] : [1, 1.05, 1],
          opacity: isListening ? [0.6, 0.9, 0.6] : [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: isListening ? 1.8 : 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className={`absolute rounded-full pointer-events-none filter blur-3xl ${
          isListening
            ? 'bg-gradient-to-tr from-saffron-500/40 via-amber-400/30 to-ink-600/30 w-80 h-80 sm:w-96 sm:h-96'
            : 'bg-gradient-to-tr from-saffron-500/15 to-ink-700/10 w-64 h-64 sm:w-72 sm:h-72'
        }`}
      />

      {/* Floating Canvas Animation Container */}
      <div className={`relative ${sizeClasses} flex items-center justify-center`}>
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Central Tactile Microphone Core */}
        <motion.button
          onClick={onToggleRecord}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className={`relative z-10 rounded-full flex flex-col items-center justify-center transition-all shadow-2xl cursor-pointer ${
            mode === 'studio'
              ? 'w-24 h-24 sm:w-28 sm:h-28'
              : mode === 'hero'
              ? 'w-20 h-20 sm:w-24 sm:h-24'
              : 'w-16 h-16'
          } ${
            isListening
              ? 'bg-gradient-to-br from-saffron-500 via-[#E8590C] to-red-600 text-white ring-4 ring-saffron-300/40 shadow-glow-saffron'
              : 'bg-gradient-to-br from-ink-900 via-ink-850 to-ink-950 text-paper-light border border-ink-700/60 hover:border-saffron-500/50 hover:shadow-glow-forest'
          }`}
          aria-label={isListening ? 'Stop recording voice' : 'Start voice agreement'}
        >
          {/* Inner core pulse animation */}
          {isListening ? (
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="flex flex-col items-center justify-center"
            >
              <Square className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white mb-0.5" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold text-white/90">
                Stop
              </span>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-saffron-400 mb-0.5 group-hover:text-white transition-colors" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold text-stone-300">
                Boliye
              </span>
            </div>
          )}

          {/* Micro ring */}
          <div className="absolute inset-1 rounded-full border border-white/10 pointer-events-none" />
        </motion.button>
      </div>

      {/* Dynamic Status Pill */}
      <div className="mt-3 flex items-center justify-center space-x-2">
        <span
          className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-tight border backdrop-blur-md transition-all ${
            isListening
              ? 'bg-saffron-500/10 border-saffron-500/30 text-saffron-700'
              : 'bg-ink-900/5 border-ink-900/10 text-ink-700'
          }`}
        >
          {isListening ? (
            <>
              <span className="w-2 h-2 rounded-full bg-saffron-500 animate-ping" />
              <span className="font-semibold">{statusLabel || 'Listening to speech...'}</span>
              <span className="text-[10px] opacity-75 font-mono">
                {isSimulated ? '(Demo Scenario)' : '(Live Audio)'}
              </span>
            </>
          ) : (
            <>
              <Radio className="w-3 h-3 text-saffron-600" />
              <span>{statusLabel || 'Tap to speak Hindi / Hinglish'}</span>
            </>
          )}
        </span>
      </div>

      {/* Floating Transcript Preview */}
      <AnimatePresence>
        {transcriptPreview && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-3 max-w-sm px-4 py-2 rounded-xl bg-paper-light/95 border border-paper-border shadow-paper-sm text-xs text-ink-800 text-center font-medium italic"
          >
            "{transcriptPreview}"
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

