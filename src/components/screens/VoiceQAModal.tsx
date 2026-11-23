// Voice Memory & Retrieval (Q&A) Interface for Hisaab Bol
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { answerJobQuery, VoiceQueryResponse } from '../../utils/nlpParser';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { formatISTDateTime } from '../../utils/date';
import {
  HelpCircle,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Search,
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
      <div className="max-w-xl mx-auto p-8 text-center">
        <p className="text-slate-500">Koi agreement select nahi hai.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-3 px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-bold"
        >
          Home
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

    const success = speechService.startListening(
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

    if (!success) {
      setIsListening(false);
    }
  };

  const supportingEvents = activeJob.timeline.filter(t =>
    response?.supportingTimelineIds.includes(t.id)
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 pb-24">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <span className="text-xs font-bold text-slate-500">
          Target: {activeJob.customerName}
        </span>
      </div>

      {/* Main Memory Retrieval Header */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm mb-5 text-center">
        <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-3 shadow-inner">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-900">
          Voice Memory & Agreement Retrieval
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
          "If it was agreed, it should be remembered." Electrician aur grahak natural voice mein
          pichla hisaab poochh sakte hain.
        </p>

        {/* Big Mic Button */}
        <div className="my-5 flex flex-col items-center">
          <button
            onClick={isListening ? () => speechService.stopListening() : handleStartListening}
            className={`w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg transition-all transform active:scale-95 ${
              isListening
                ? 'bg-red-500 text-white ring-8 ring-red-100 animate-pulse'
                : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white ring-8 ring-orange-100 hover:shadow-xl'
            }`}
          >
            <Mic className="w-8 h-8 mb-0.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-wider">
              {isListening ? 'Sun Rahe Hain' : 'Poochhein'}
            </span>
          </button>
        </div>

        {/* Input box */}
        <div className="flex items-center space-x-2 max-w-md mx-auto">
          <input
            type="text"
            value={inputQuery}
            onChange={e => setInputQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleRunQuery(inputQuery)}
            placeholder="e.g. Kitna baaki hai? / Kya tay hua tha?"
            className="flex-1 p-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <button
            onClick={() => handleRunQuery(inputQuery)}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-sm"
          >
            Search
          </button>
        </div>
      </div>

      {/* Suggested Spoken Questions */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-5">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
          Tap Any Common Spoken Question (Delhi-NCR Hinglish):
        </span>
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_QUERIES.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleRunQuery(q)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-orange-50 hover:text-orange-900 hover:border-orange-300 border border-slate-200 text-xs font-medium text-slate-700 transition-all text-left"
            >
              💬 "{q}"
            </button>
          ))}
        </div>
      </div>

      {/* ANSWER BOX WITH SPOKEN AUDIO AND SUPPORTING TIMELINE ENTRIES */}
      {response && (
        <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl p-6 border border-orange-200 shadow-sm mb-5 animate-scaleUp">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-orange-600" />
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                System Answer (Retrieved from Stored Records)
              </h3>
            </div>

            <button
              onClick={isSpeaking ? stopSpeaking : () => speakText(response.spokenAnswer)}
              className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm ${
                isSpeaking
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-white text-orange-900 border border-orange-300 hover:bg-orange-100'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isSpeaking ? 'Stop Voice' : 'Spoken Answer'}</span>
            </button>
          </div>

          {/* Primary Spoken Hinglish Quote */}
          <div className="p-4 bg-white/90 rounded-2xl border border-orange-200 shadow-inner mb-4">
            <span className="text-[10px] font-bold text-orange-800 uppercase tracking-wider block mb-1">
              Spoken Hinglish:
            </span>
            <p className="text-base font-extrabold text-slate-900 leading-snug">
              "{response.spokenAnswer}"
            </p>
          </div>

          {/* Detailed text answer */}
          <p className="text-xs text-slate-700 leading-relaxed font-medium mb-4">
            {response.textAnswer}
          </p>

          {/* Supporting Timeline Entries */}
          {supportingEvents.length > 0 && (
            <div className="pt-3 border-t border-orange-200/80">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Supporting Immutable Timeline Records ({supportingEvents.length}):
              </span>
              <div className="space-y-2">
                {supportingEvents.map(ev => (
                  <div
                    key={ev.id}
                    className="p-3 bg-white/80 rounded-xl border border-orange-200/70 text-xs flex items-start justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900">{ev.title}</h4>
                      <p className="text-[11px] text-slate-600">{ev.description}</p>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono shrink-0 ml-2">
                      {formatISTDateTime(ev.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
