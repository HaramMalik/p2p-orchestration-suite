import React, { useState } from 'react';
import { LanguageType } from '../types';
import { COST_RECOMMENDATIONS } from '../data/mockData';
import { UserCheck, Sliders, UploadCloud, Server, ShieldCheck, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

interface Tab5RecommendationsProps {
  onOpenDataPackModal: () => void;
  language: LanguageType;
}

export const Tab5Recommendations: React.FC<Tab5RecommendationsProps> = ({ onOpenDataPackModal, language }) => {
  const [monthlyVolumeScale, setMonthlyVolumeScale] = useState<number>(1500);

  // Total calculated savings based on slider
  const totalHoursSavedMonth = COST_RECOMMENDATIONS.reduce((acc, rec) => acc + (monthlyVolumeScale * (rec.hoursSavedPerRequest * (rec.reworkReductionPct / 100))), 0);
  const totalFteSaved = (totalHoursSavedMonth / 160).toFixed(1);
  const cycleTimeCompressionDays = (2.4 * (monthlyVolumeScale / 1000)).toFixed(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header intro */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {language === 'en' ? 'Costed Automation Recommender & Enterprise Architecture' : 'توصيات الأتمتة المكلّفة وهندسة المؤسسة'}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {language === 'en'
            ? 'Actionable process optimization interventions derived from event log process mining with interactive ROI calculators and secure deployment blueprints.'
            : 'توصيات تحسين العمليات المستمدة من تعدين السجلات مع حاسبة العائد على الاستثمار.'}
        </p>
      </div>

      {/* Interactive ROI Calculator Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-mono tracking-wider text-amber-400">Interactive ROI Calculator</div>
            <h2 className="text-xl font-bold mt-1">Emirates P2P Process Automation Impact Simulator</h2>
          </div>
          <div className="bg-slate-800/80 px-4 py-3 rounded-xl border border-slate-700 text-right">
            <div className="text-xs text-slate-400">Monthly P2P Request Volume</div>
            <div className="text-2xl font-extrabold font-mono text-amber-400">{monthlyVolumeScale.toLocaleString()} Requests</div>
          </div>
        </div>

        {/* Volume Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-400 font-medium">
            <span>500 Requests/mo</span>
            <span>2,500 Requests/mo</span>
            <span>5,000 Requests/mo</span>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={100}
            value={monthlyVolumeScale}
            onChange={(e) => setMonthlyVolumeScale(parseInt(e.target.value))}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        {/* Calculated Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <div className="text-xs text-slate-400">Total Hours Saved / Month</div>
            <div className="text-3xl font-extrabold text-white font-mono mt-1">{Math.round(totalHoursSavedMonth).toLocaleString()} hrs</div>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <div className="text-xs text-slate-400">Equivalent Full-Time FTEs Saved</div>
            <div className="text-3xl font-extrabold text-emerald-400 font-mono mt-1">{totalFteSaved} FTEs</div>
          </div>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/60">
            <div className="text-xs text-slate-400">Cycle Time Compression</div>
            <div className="text-3xl font-extrabold text-amber-400 font-mono mt-1">~{cycleTimeCompressionDays} Days Faster</div>
          </div>
        </div>
      </div>

      {/* Top 5 Cost Recommendations Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Top 5 Costed Process Recommendations</h2>
          <p className="text-xs text-slate-500 mt-0.5">Identified through bottleneck mining of Q3 event logs</p>
        </div>

        <div className="space-y-4">
          {COST_RECOMMENDATIONS.map((rec) => (
            <div key={rec.id} className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-red-700 text-white">{rec.id}</span>
                  <h3 className="text-sm font-bold text-slate-900">{rec.title}</h3>
                </div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  Expected Rework Reduction: {rec.reworkReductionPct}%
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-800">Problem & Log Evidence:</div>
                  <p className="text-slate-600 leading-relaxed">{rec.problem}</p>
                  <p className="text-slate-500 italic mt-1">{rec.evidence}</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                  <div className="font-bold text-red-700">Recommended Automation Intervention:</div>
                  <p className="text-slate-700 leading-relaxed">{rec.intervention}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CSV & Data Pack Ingestion Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-red-700" />
            <h2 className="text-base font-bold text-slate-900">Official Data Pack & CSV Ingestion</h2>
          </div>
          <p className="text-xs text-slate-500">
            Upload custom CSV data packs (`p2p_event_log.csv`, `requests.csv`, `test_set_requests.csv`) to instantly update process mining models and risk predictors.
          </p>

          <div
            onClick={onOpenDataPackModal}
            className="border-2 border-dashed border-slate-300 hover:border-red-700 rounded-2xl p-8 text-center cursor-pointer transition-colors bg-slate-50/50 hover:bg-red-50/20 group"
          >
            <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-red-700 mx-auto mb-3 transition-colors" />
            <div className="text-sm font-bold text-slate-900">Click to Open Data Pack Uploader</div>
            <div className="text-xs text-slate-500 mt-1">Supports drag-and-drop CSV parsing for event logs and test sets</div>
          </div>
        </div>

        {/* Emirates Enterprise Deployment Blueprint */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">Emirates Enterprise Deployment & Security Blueprint</h2>
          </div>
          <p className="text-xs text-slate-500">
            Zero external data retention architecture deployed inside Emirates' Azure UAE North secure VPC / on-prem Kubernetes.
          </p>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900">Oracle Fusion HCM & SAP SuccessFactors Integration:</span> Bi-directional secure API sidecar syncing position structures and commit transactions without exposing underlying PII.
              </div>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900">Client-Side Privacy Guardrail:</span> All event log mining and test set predictions execute entirely in the browser sandbox.
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
