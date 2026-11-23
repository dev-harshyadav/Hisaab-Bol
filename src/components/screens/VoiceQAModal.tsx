// Voice Memory & Retrieval Experience - Spoken Querying against Stored Records
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { answerJobQuery, VoiceQueryResponse } from '../../utils/nlpParser';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { formatISTDateTime } from '../../utils/date';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowLeft,
  Search,
  CheckCircle2,
} from 'lucide-react';

const SUGGESTED_QUERIES = [
  'Kitna baaki hai?',
  'Kya tay hua tha?',
  'Sharma ji ka original agreement kya tha?',
  'Kitna extra kaam hua?',
  'Kitna payment mila?',
  'Material ka paisa included tha?',
  'Customer ne extra sockets approve kiye the?',
];

export const VoiceQAModal: React.FC = () => {
  const { activeJob, navigate, speakText, stopSpeaking, isSpeaking } = useApp();

  const [inputQuery, setInputQuery] = useState('');
  const [response, setResponse] = useState<VoiceQueryResponse | null>(null);
  const [isListening, setIsListening] = useState(false);

  if (!activeJob) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center">
        <p className="text-stone-500 font-sans text-sm">Koi agreement record select nahi hai.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-4 px-5 py-2.5 bg-ink-900 text-paper-light rounded-full text-xs font-mono"
        >
          Return to Ledger
        </button>
      </div>
    );
  }

  const handleRunQuery = (queryText: string) => {
    setInputQuery(queryText);
    sounds.playUpdate();

    const ans = answerJobQuery(queryText, activeJob);
    setResponse(ans);
    speakText(ans.spokenAnswer);
  };

  const handleStartListening = () => {
    sounds.playMicStart();
    setIsListening(true);
    setResponse(null);

    const started = speechService.startListening(
      result => {
        setInputQuery(result.transcript);
        if (result.isFinal) {
          setIsListening(false);
          sounds.playMicStop();
          handleRunQuery(result.transcript);
        }
      },
      () => {
        setIsListening(false);
        sounds.playMicStop();
      },
      () => {
        setIsListening(false);
      }
    );

    if (!started) {
      setIsListening(false);
    }
  };

  const supportingEvents = activeJob.timeline.filter(t =>
    response?.supportingTimelineIds.includes(t.id)
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-32">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-mono font-medium text-stone-600 hover:text-ink-900 bg-paper-light px-3.5 py-1.5 rounded-full border border-paper-border shadow-paper-sm transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ledger</span>
        </button>

        <span className="text-xs font-mono font-bold text-stone-500">
          Target Record: {activeJob.customerName}
        </span>
      </div>

      {/* Main Memory Retrieval Studio Card */}
      <div className="p-6 sm:p-10 rounded-3xl bg-paper-light border border-paper-border shadow-paper-md text-center mb-6">
        <div className="w-12 h-12 rounded-2xl bg-saffron-100 text-saffron-700 flex items-center justify-center mx-auto mb-3 shadow-inner">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-ink-950">
          Voice Memory & Agreement Retrieval
        </h2>
        <p className="font-sans text-xs sm:text-sm text-stone-500 mt-1 max-w-md mx-auto">
          "If it was agreed, it should be remembered." Electricians and customers can query prior terms, approvals, and balances naturally.
        </p>

        {/* Central Spoken Mic Button */}
        <div className="my-6 flex flex-col items-center">
          <motion.button
            onClick={isListening ? () => speechService.stopListening() : handleStartListening}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-paper-md transition-all ${
              isListening
                ? 'bg-red-500 text-white ring-4 ring-red-200 animate-pulse'
                : 'bg-ink-900 hover:bg-ink-850 text-paper-light hover:shadow-glow-forest'
            }`}
          >
            <Mic className="w-8 h-8 text-saffron-400 mb-0.5" />
            <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">
              {isListening ? 'Listening' : 'Poochhein'}
            </span>
          </motion.button>
        </div>

        {/* Search input */}
        <div className="flex items-center space-x-2 max-w-md mx-auto">
          <input
            type="text"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleRunQuery(inputQuery)}
            placeholder="e.g. Kitna baaki hai? / Kya tay hua tha?"
            className="flex-1 p-3 text-xs font-sans rounded-full bg-paper-soft border border-paper-border focus:outline-none focus:ring-2 focus:ring-ink-900"
          />
          <button
            onClick={() => handleRunQuery(inputQuery)}
            className="px-5 py-3 rounded-full bg-ink-900 hover:bg-ink-850 text-paper-light text-xs font-mono font-bold shadow-paper-sm transition-all"
          >
            Query
          </button>
        </div>
      </div>

      {/* Suggested Spoken Questions */}
      <div className="p-5 rounded-3xl bg-paper-light border border-paper-border shadow-paper-sm mb-6">
        <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-3 font-semibold">
          Tap Common Indian Trade Questions:
        </span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUERIES.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleRunQuery(q)}
              className="px-3.5 py-2 rounded-2xl bg-paper-soft hover:bg-saffron-50 hover:border-saffron-300 border border-paper-border text-xs font-mono text-ink-900 transition-all text-left"
            >
              💬 "{q}"
            </button>
          ))}
        </div>
      </div>

      {/* RETRIEVED ANSWER CARD WITH SPOKEN AUDIO & TIMELINE PROOFS */}
      <AnimatePresence>
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-paper-light to-paper-soft border border-saffron-200 shadow-paper-lg mb-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-paper-border mb-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-saffron-600" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-950">
                  Retrieved Record Response
                </h3>
              </div>

              <button
                onClick={isSpeaking ? stopSpeaking : () => speakText(response.spokenAnswer)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all shadow-paper-sm ${
                  isSpeaking
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-paper-light hover:bg-paper-soft text-ink-900 border border-paper-border'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-saffron-600" />}
                <span>{isSpeaking ? 'Stop Voice' : 'Spoken Audio'}</span>
              </button>
            </div>

            {/* Spoken Quote Box */}
            <div className="p-4 sm:p-5 rounded-2xl bg-paper-light border border-paper-border shadow-inner mb-4">
              <span className="text-[10px] font-mono font-bold text-saffron-700 uppercase tracking-widest block mb-1">
                Natural Hinglish Spoken Answer:
              </span>
              <p className="font-serif text-xl sm:text-2xl font-bold text-ink-950 leading-snug">
                "{response.spokenAnswer}"
              </p>
            </div>

            {/* Detailed factual description */}
            <p className="text-xs font-sans text-stone-700 leading-relaxed font-medium mb-5">
              {response.textAnswer}
            </p>

            {/* Supporting Timeline Records */}
            {supportingEvents.length > 0 && (
              <div className="pt-4 border-t border-paper-border">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-2.5 font-semibold">
                  Supporting Immutable Records ({supportingEvents.length}):
                </span>
                <div className="space-y-2">
                  {supportingEvents.map(ev => (
                    <div
                      key={ev.id}
                      className="p-3.5 rounded-2xl bg-paper-light border border-paper-border text-xs flex items-start justify-between"
                    >
                      <div>
                        <h4 className="font-serif font-bold text-ink-950 text-sm">{ev.title}</h4>
                        <p className="text-xs text-stone-600 font-sans mt-0.5">{ev.description}</p>
                      </div>
                      <span className="text-[11px] font-mono text-stone-400 shrink-0 ml-3">
                        {formatISTDateTime(ev.timestamp)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
