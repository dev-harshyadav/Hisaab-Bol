// Workspace Page 7: Voice Memory & Knowledge Query Interface
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { answerJobQuery, VoiceQueryResponse } from '../../../utils/nlpParser';
import { speechService } from '../../../utils/speech';
import { sounds } from '../../../utils/soundEffects';
import { formatISTDateTime } from '../../../utils/date';
import {
  Sparkles,
  Mic,
  Volume2,
  VolumeX,
  Search,
  CheckCircle2,
  HelpCircle,
  Square,
  ArrowRight,
  Database,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTED_QUERIES = [
  'Kitna baaki hai?',
  'Kya tay hua tha?',
  'Sharma ji ka original agreement kya tha?',
  'Kitna extra kaam hua?',
  'Kitna payment mila?',
  'Material ka paisa included tha ya alag?',
  'Customer ne extra sockets approve kiye the?',
];

export const MemoryPage: React.FC = () => {
  const { jobs, activeJobId, selectJob, speakText, stopSpeaking, isSpeaking } = useApp();
  const [selectedJobId, setSelectedJobId] = useState(activeJobId || jobs[0]?.id || '');
  const [inputQuery, setInputQuery] = useState('');
  const [response, setResponse] = useState<VoiceQueryResponse | null>(null);
  const [isListening, setIsListening] = useState(false);

  const selectedJob = jobs.find(j => j.id === selectedJobId) || jobs[0];

  const handleRunQuery = (queryText: string) => {
    if (!selectedJob || !queryText.trim()) return;
    setInputQuery(queryText);
    sounds.playUpdate();

    const ans = answerJobQuery(queryText, selectedJob);
    setResponse(ans);
    speakText(ans.spokenAnswer);
  };

  const handleStartListening = () => {
    if (isListening) {
      speechService.stopListening();
      setIsListening(false);
      sounds.playMicStop();
      return;
    }

    sounds.playMicStart();
    setIsListening(true);
    setInputQuery('');

    const started = speechService.startListening(
      res => {
        setInputQuery(res.transcript);
        if (res.isFinal) {
          setIsListening(false);
          sounds.playMicStop();
          handleRunQuery(res.transcript);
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

  return (
    <div className="max-w-4xl mx-auto space-y-6 text-left">
      {/* Page Header */}
      <div>
        <div className="flex items-center space-x-2 text-xs font-mono text-[#F6A84B] font-bold uppercase tracking-wider mb-1">
          <Database className="w-3.5 h-3.5 text-[#E85B27]" />
          <span>Grounded Agreement Memory</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#10271F]">
          Memory & Spoken Q&A
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#88857D] mt-0.5">
          Ask conversational questions against stored work agreements, payments, and approved changes.
        </p>
      </div>

      {/* Target Agreement Selector */}
      <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
        <span className="text-[#88857D] font-bold uppercase">Querying Target Customer:</span>
        <select
          value={selectedJobId}
          onChange={e => {
            setSelectedJobId(e.target.value);
            selectJob(e.target.value);
            setResponse(null);
          }}
          className="p-2 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] text-[#10271F] font-bold font-sans focus:outline-none focus:ring-2 focus:ring-[#10271F]"
        >
          {jobs.map(j => (
            <option key={j.id} value={j.id}>
              {j.customerName} ({j.workerTrade})
            </option>
          ))}
        </select>
      </div>

      {/* Query Input Box with Voice & Text */}
      <div className="p-6 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-xl space-y-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-4 h-4 text-[#F6A84B]" />
          <span className="text-xs font-mono text-[#CADBD0]">
            Speak or type your question in Hindi, Hinglish, or English:
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={inputQuery}
              onChange={e => setInputQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleRunQuery(inputQuery)}
              placeholder="e.g. Kitna baaki hai? / Material ka kya tay hua tha?"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#071E17] border border-[#1E3B30] text-[#F8F5EC] text-sm font-sans focus:outline-none focus:ring-2 focus:ring-[#E85B27]"
            />
          </div>

          <button
            onClick={handleStartListening}
            className={`p-3 rounded-full transition-all shrink-0 ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-[#E85B27] hover:bg-[#c5491c] text-white shadow-hisaab-sm'
            }`}
            title="Ask via voice"
          >
            {isListening ? <Square className="w-5 h-5 fill-current" /> : <Mic className="w-5 h-5" />}
          </button>

          <button
            onClick={() => handleRunQuery(inputQuery)}
            className="px-5 py-3 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-[#10271F] font-mono text-xs font-bold shrink-0"
          >
            Ask
          </button>
        </div>

        {/* Suggested Quick Queries */}
        <div className="pt-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-2 font-bold">
            Suggested Queries:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUERIES.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleRunQuery(q)}
                className="px-3 py-1.5 rounded-full bg-[#071E17] hover:bg-[#1E3B30] text-[#CADBD0] hover:text-[#F8F5EC] border border-[#1E3B30] text-xs font-mono transition-colors text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Structured Query Response Card */}
      <AnimatePresence>
        {response && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="p-6 rounded-3xl bg-[#FDFBF7] border-2 border-[#10271F] shadow-hisaab-md space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5]">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-mono font-bold text-[#10271F] uppercase tracking-wider">
                  Verified from Agreement Records • Intent: {response.intent}
                </span>
              </div>

              <button
                onClick={isSpeaking ? stopSpeaking : () => speakText(response.spokenAnswer)}
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all ${
                  isSpeaking
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-[#EFEAE2] text-[#10271F] hover:bg-stone-200'
                }`}
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#E85B27]" />}
                <span>{isSpeaking ? 'Stop Audio' : 'Play Audio Readback'}</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5]">
              <span className="text-[10px] font-mono text-[#88857D] uppercase font-bold block mb-1">
                Answer:
              </span>
              <p className="font-serif text-2xl font-bold text-[#10271F]">
                "{response.spokenAnswer}"
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono text-stone-600">
              <span className="font-bold text-[#10271F] block mb-0.5">Details & Breakdown:</span>
              {response.textAnswer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
