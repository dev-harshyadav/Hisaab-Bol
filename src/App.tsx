// Main App container for Hisaab Bol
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

const MainContent: React.FC = () => {
  const { currentScreen } = useApp();

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <Header />
      <GuidedDemoBar />
      <div className="flex-1">
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'voice_capture' && <VoiceCaptureScreen />}
        {currentScreen === 'agreement_review' && <AgreementReviewScreen />}
        {currentScreen === 'customer_review' && <CustomerReviewScreen />}
        {currentScreen === 'timeline' && <JobTimelineScreen />}
        {currentScreen === 'qa_memory' && <VoiceQAModal />}
      </div>
    </main>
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
