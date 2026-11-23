// Main Application Architecture for Hisaab Bol
// Dual Experience: High-Craft Storytelling Landing + Dedicated High-Speed Voice Workspace
import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LandingExperience } from './components/landing/LandingExperience';
import { WorkspaceLayout } from './components/workspace/WorkspaceLayout';
import { CustomerReviewScreen } from './components/screens/CustomerReviewScreen';
import { AnimatePresence, motion } from 'framer-motion';

const MainContent: React.FC = () => {
  const { currentView } = useApp();

  return (
    <AnimatePresence mode="wait">
      {currentView === 'landing' && (
        <motion.div
          key="landing-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <LandingExperience />
        </motion.div>
      )}

      {currentView === 'workspace' && (
        <motion.div
          key="workspace-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <WorkspaceLayout />
        </motion.div>
      )}

      {currentView === 'customer' && (
        <motion.div
          key="customer-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="min-h-screen bg-[#F8F5EC] text-[#17221D] font-sans selection:bg-[#E85B27]/20 selection:text-[#10271F]"
        >
          <CustomerReviewScreen />
        </motion.div>
      )}
    </AnimatePresence>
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
