// Main Application Architecture for Hisaab Bol
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { GuidedDemoBar } from './components/GuidedDemoBar';
import { HomeScreen } from './components/screens/HomeScreen';
import { VoiceCaptureScreen } from './components/screens/VoiceCaptureScreen';
import { AgreementReviewScreen } from './components/screens/AgreementReviewScreen';
import { CustomerReviewScreen } from './components/screens/CustomerReviewScreen';
import { JobTimelineScreen } from './components/screens/JobTimelineScreen';
import { VoiceQAModal } from './components/screens/VoiceQAModal';
import { AnimatePresence, motion } from 'framer-motion';

const MainContent: React.FC = () => {
  const { currentScreen } = useApp();

  return (
    <div className="min-h-screen bg-paper-base text-ink-950 flex flex-col font-sans selection:bg-saffron-500/20 selection:text-ink-950">
      <Header />
      <GuidedDemoBar />
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {currentScreen === 'home' && <HomeScreen />}
            {currentScreen === 'voice_capture' && <VoiceCaptureScreen />}
            {currentScreen === 'agreement_review' && <AgreementReviewScreen />}
            {currentScreen === 'customer_review' && <CustomerReviewScreen />}
            {currentScreen === 'timeline' && <JobTimelineScreen />}
            {currentScreen === 'qa_memory' && <VoiceQAModal />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
};

export default App;
