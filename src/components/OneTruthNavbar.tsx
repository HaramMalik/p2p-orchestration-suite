import React from 'react';
import { PriorityRank } from '../engine/types';
import { 
  ShieldCheck, 
  GitMerge, 
  Network, 
  BarChart3, 
  UploadCloud, 
  FileText, 
  Download, 
  CheckCircle2, 
  AlertTriangle,
  Plane,
  History
} from 'lucide-react';

export type PersonaType = 'steward' | 'systems_owner' | 'analytics_lead';
export type OneTruthTab = 'workbench' | 'entity_matcher' | 'blast_radius' | 'analytics' | 'uploader' | 'audit_arch';

interface NavbarProps {
  currentPersona: PersonaType;
  setCurrentPersona: (p: PersonaType) => void;
  activeTab: OneTruthTab;
  setActiveTab: (t: OneTruthTab) => void;
  totalAnomalies: number;
  criticalP1Count: number;
  overallTrustScore: number;
  onExportJudgeCSV: () => void;
  onOpenUploadModal: () => void;
}

export const OneTruthNavbar: React.FC<NavbarProps> = ({
  currentPersona,
  setCurrentPersona,
  activeTab,
  setActiveTab,
  totalAnomalies,
  criticalP1Count,
  overallTrustScore,
  onExportJudgeCSV,
  onOpenUploadModal
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-lg">
      {/* Top Banner Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Emirates Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-red-700 flex items-center justify-center shadow-md text-white font-black tracking-wider border border-red-500/40">
              <Plane className="w-6 h-6 transform -rotate-45" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                <span>Emirates OneTruth</span>
                <span className="text-[10px] uppercase font-mono tracking-wider bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  Golden Record Engine
                </span>
              </div>
              <div className="text-xs text-slate-400 hidden sm:block">
                Multi-System HR Entity Resolution, Anomaly Detection & Impact Analysis
              </div>
            </div>
          </div>

          {/* Persona Switcher */}
          <div className="hidden md:flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 shadow-inner">
            <button
              onClick={() => {
                setCurrentPersona('steward');
                setActiveTab('workbench');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                currentPersona === 'steward'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              HR Data Steward
            </button>
            <button
              onClick={() => {
                setCurrentPersona('systems_owner');
                setActiveTab('blast_radius');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                currentPersona === 'systems_owner'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              HR Systems Owner
            </button>
            <button
              onClick={() => {
                setCurrentPersona('analytics_lead');
                setActiveTab('analytics');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                currentPersona === 'analytics_lead'
                  ? 'bg-red-700 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
              }`}
            >
              HR Analytics Lead
            </button>
          </div>

          {/* Live Engine Telemetry & Export CTA */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Live Trust Metric */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-slate-800/60 rounded-lg border border-slate-700 text-xs font-mono">
              <span className="text-slate-400">Trust Score:</span>
              <span className={`font-bold ${overallTrustScore > 80 ? 'text-emerald-400' : 'text-amber-400'}`}>
                {overallTrustScore}%
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-red-400 font-bold">{criticalP1Count} P1</span>
            </div>

            {/* 1-Click Judge Test-Set CSV Exporter */}
            <button
              onClick={onExportJudgeCSV}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-lg text-xs shadow-md transition-all whitespace-nowrap"
              title="Download Judge-Scoring CSV"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export Judge CSV</span>
            </button>

            {/* Upload Data Pack */}
            <button
              onClick={onOpenUploadModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
              title="Upload Custom CSV Pack"
            >
              <UploadCloud className="w-4 h-4 text-amber-400" />
              <span className="hidden md:inline">Data Pack</span>
            </button>
          </div>

        </div>

        {/* 6 Tabs Sub-Navigation Bar */}
        <div className="flex items-center gap-1 overflow-x-auto py-2.5 border-t border-slate-800/80 text-xs font-medium text-slate-300 no-scrollbar">
          <button
            onClick={() => setActiveTab('workbench')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'workbench'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
            <span>1. Steward Workbench (Queue & HITL)</span>
            <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-red-900/60 text-red-300 font-mono">
              {totalAnomalies}
            </span>
          </button>

          <span className="text-slate-700">·</span>

          <button
            onClick={() => setActiveTab('entity_matcher')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'entity_matcher'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5 text-amber-400" />
            <span>2. Entity Resolution & Raw Editor</span>
          </button>

          <span className="text-slate-700">·</span>

          <button
            onClick={() => setActiveTab('blast_radius')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'blast_radius'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <Network className="w-3.5 h-3.5 text-blue-400" />
            <span>3. Blast-Radius & Dependencies</span>
          </button>

          <span className="text-slate-700">·</span>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'analytics'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
            <span>4. Analytics & Natural-Language Box</span>
          </button>

          <span className="text-slate-700">·</span>

          <button
            onClick={() => setActiveTab('uploader')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'uploader'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <UploadCloud className="w-3.5 h-3.5 text-purple-400" />
            <span>5. CSV Data Pack & Test-Set Export</span>
          </button>

          <span className="text-slate-700">·</span>

          <button
            onClick={() => setActiveTab('audit_arch')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${
              activeTab === 'audit_arch'
                ? 'bg-slate-800 text-white border border-slate-700 font-semibold'
                : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <History className="w-3.5 h-3.5 text-cyan-400" />
            <span>6. Audit Trail & Architecture</span>
          </button>
        </div>

      </div>
    </header>
  );
};
