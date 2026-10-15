import React, { useState } from 'react';
import { RoleType, TabType, LanguageType, P2PRequest } from './types';
import { INITIAL_REQUESTS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Tab1Submission } from './components/Tab1Submission';
import { Tab2Tracker } from './components/Tab2Tracker';
import { Tab3OpsWorkbench } from './components/Tab3OpsWorkbench';
import { Tab4ProcessMining } from './components/Tab4ProcessMining';
import { Tab5Recommendations } from './components/Tab5Recommendations';
import { DataPackModal } from './components/DataPackModal';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<RoleType>('line_manager');
  const [activeTab, setActiveTab] = useState<TabType>('submission');
  const [language, setLanguage] = useState<LanguageType>('en');
  const [requests, setRequests] = useState<P2PRequest[]>(INITIAL_REQUESTS);
  const [isDataPackModalOpen, setIsDataPackModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAddRequest = (newReq: P2PRequest) => {
    setRequests(prev => [newReq, ...prev]);
    setToastMessage(`Successfully submitted request ${newReq.id}`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleUpdateRequest = (updated: P2PRequest) => {
    setRequests(prev => prev.map(r => r.id === updated.id ? updated : r));
    setToastMessage(`Updated request ${updated.id}`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleDataLoaded = (summary: string) => {
    setToastMessage(summary);
    setTimeout(() => setToastMessage(null), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-red-700 selection:text-white">
      
      {/* Persistent Top Navigation Header */}
      <Navbar
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        onOpenDataPackModal={() => setIsDataPackModalOpen(true)}
      />

      {/* Global Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1 pb-16">
        {activeTab === 'submission' && (
          <Tab1Submission
            onAddRequest={handleAddRequest}
            language={language}
          />
        )}
        {activeTab === 'tracker' && (
          <Tab2Tracker
            requests={requests}
            language={language}
          />
        )}
        {activeTab === 'ops_workbench' && (
          <Tab3OpsWorkbench
            activeRequests={requests}
            onUpdateRequest={handleUpdateRequest}
            language={language}
          />
        )}
        {activeTab === 'process_mining' && (
          <Tab4ProcessMining
            language={language}
          />
        )}
        {activeTab === 'recommendations' && (
          <Tab5Recommendations
            onOpenDataPackModal={() => setIsDataPackModalOpen(true)}
            language={language}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>Emirates P2P FlightDeck · Intelligent Position-to-Person Orchestration & Process Mining Suite</div>
          <div className="text-slate-500">Secure Enterprise Edition · Zero External Data Retention</div>
        </div>
      </footer>

      {/* Data Pack Ingestion Modal */}
      <DataPackModal
        isOpen={isDataPackModalOpen}
        onClose={() => setIsDataPackModalOpen(false)}
        onDataLoaded={handleDataLoaded}
      />

    </div>
  );
}
