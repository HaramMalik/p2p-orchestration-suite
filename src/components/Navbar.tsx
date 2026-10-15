import React from 'react';
import { RoleType, TabType, LanguageType } from '../types';
import { Plane, ShieldCheck, BarChart3, UserCheck, FileText, UploadCloud, Globe } from 'lucide-react';

interface NavbarProps {
  currentRole: RoleType;
  setCurrentRole: (role: RoleType) => void;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  onOpenDataPackModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  setCurrentRole,
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  onOpenDataPackModal
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-red-700 flex items-center justify-center shadow-inner text-white">
              <Plane className="w-6 h-6 transform -rotate-45" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white flex items-center gap-2">
                Emirates P2P FlightDeck
                <span className="text-[10px] uppercase tracking-wider bg-amber-600/20 text-amber-400 px-1.5 py-0.5 rounded font-mono border border-amber-500/30">
                  Enterprise
                </span>
              </div>
              <div className="text-xs text-slate-400 hidden sm:block">
                {language === 'en' ? 'Position-to-Person Orchestration & Process Mining' : 'منظومة تنسيق وعمليات الموارد البشرية'}
              </div>
            </div>
          </div>

          {/* Role Switcher & Navigation Tabs */}
          <div className="hidden md:flex items-center gap-2 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
            <button
              onClick={() => {
                setCurrentRole('line_manager');
                setActiveTab('submission');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                currentRole === 'line_manager'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {language === 'en' ? 'Line Manager View' : 'عرض مدير الخط'}
            </button>
            <button
              onClick={() => {
                setCurrentRole('hr_ops');
                setActiveTab('ops_workbench');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                currentRole === 'hr_ops'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {language === 'en' ? 'HR Ops Specialist' : 'أخصائي عمليات الموارد البشرية'}
            </button>
            <button
              onClick={() => {
                setCurrentRole('process_owner');
                setActiveTab('process_mining');
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                currentRole === 'process_owner'
                  ? 'bg-red-700 text-white shadow'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {language === 'en' ? 'Process Owner' : 'مالك العمليات'}
            </button>
          </div>

          {/* Right Controls: Language & Data Pack */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium text-slate-200 transition-colors"
              title="Toggle English / Arabic"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              onClick={onOpenDataPackModal}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-slate-950 font-semibold rounded-lg text-xs shadow transition-all whitespace-nowrap"
            >
              <UploadCloud className="w-4 h-4" />
              <span className="hidden sm:inline">{language === 'en' ? 'Data Pack & CSV' : 'حزمة البيانات والملفات'}</span>
            </button>
          </div>

        </div>

        {/* Sub-Navigation Bar for Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto py-2.5 border-t border-slate-800 text-xs font-medium text-slate-300">
          <button
            onClick={() => { setActiveTab('submission'); setCurrentRole('line_manager'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'submission' ? 'bg-slate-800 text-white border border-slate-700' : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-red-400" />
            <span>{language === 'en' ? '1. Guided Submission' : '1. التقديم الموجه'}</span>
          </button>
          <span className="text-slate-700">·</span>
          <button
            onClick={() => { setActiveTab('tracker'); setCurrentRole('line_manager'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'tracker' ? 'bg-slate-800 text-white border border-slate-700' : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <Plane className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'en' ? '2. Live Tracker & Assistant' : '2. المتتبع الحي والمساعد'}</span>
          </button>
          <span className="text-slate-700">·</span>
          <button
            onClick={() => { setActiveTab('ops_workbench'); setCurrentRole('hr_ops'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'ops_workbench' ? 'bg-slate-800 text-white border border-slate-700' : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{language === 'en' ? '3. HR Ops Risk Queue & Predictor' : '3. قائمة مخاطر العمليات ومتنبئ'}</span>
          </button>
          <span className="text-slate-700">·</span>
          <button
            onClick={() => { setActiveTab('process_mining'); setCurrentRole('process_owner'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'process_mining' ? 'bg-slate-800 text-white border border-slate-700' : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-blue-400" />
            <span>{language === 'en' ? '4. Process Mining & Bottlenecks' : '4. تعدين العمليات والاختناقات'}</span>
          </button>
          <span className="text-slate-700">·</span>
          <button
            onClick={() => { setActiveTab('recommendations'); setCurrentRole('process_owner'); }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'recommendations' ? 'bg-slate-800 text-white border border-slate-700' : 'hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-purple-400" />
            <span>{language === 'en' ? '5. ROI & Architecture' : '5. العائد على الاستثمار والهندسة'}</span>
          </button>
        </div>

      </div>
    </header>
  );
};
