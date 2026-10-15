import React, { useState } from 'react';
import { ReportTrustScore, CoreHRRecord, PayrollRecord, AccessDirectoryRecord, GoldenEntity, DetectedIssue } from '../engine/types';
import { executeAnalyticalQuery } from '../engine/reconciliationEngine';
import { 
  BarChart3, 
  MessageSquare, 
  Send, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowRight,
  Database,
  Search
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';

interface Tab4AnalyticsLeadProps {
  reportTrustScores: ReportTrustScore[];
  coreHR: CoreHRRecord[];
  payroll: PayrollRecord[];
  accessDirectory: AccessDirectoryRecord[];
  goldenEntities: GoldenEntity[];
  issues: DetectedIssue[];
}

export const Tab4AnalyticsLead: React.FC<Tab4AnalyticsLeadProps> = ({
  reportTrustScores,
  coreHR,
  payroll,
  accessDirectory,
  goldenEntities,
  issues
}) => {
  const [userQuery, setUserQuery] = useState<string>('How many terminated leavers still have active payroll or directory access?');
  const [activeQueryResult, setActiveQueryResult] = useState(() => 
    executeAnalyticalQuery(
      'How many terminated leavers still have active payroll or directory access?',
      coreHR,
      payroll,
      accessDirectory,
      goldenEntities,
      issues
    )
  );

  const handleRunQuery = (customPrompt?: string) => {
    const q = customPrompt || userQuery;
    if (!q.trim()) return;
    const result = executeAnalyticalQuery(q, coreHR, payroll, accessDirectory, goldenEntities, issues);
    setActiveQueryResult(result);
    if (customPrompt) setUserQuery(customPrompt);
  };

  // Prepare chart data for Recharts
  const chartData = reportTrustScores.map(r => ({
    name: r.reportName.length > 25 ? r.reportName.substring(0, 22) + '...' : r.reportName,
    fullName: r.reportName,
    preFixScore: r.trustScorePreFix,
    postFixScore: r.trustScorePostFix,
    anomalies: r.anomalousRecords
  }));

  const avgPreTrust = Math.round(reportTrustScores.reduce((acc, r) => acc + r.trustScorePreFix, 0) / reportTrustScores.length);
  const avgPostTrust = Math.round(reportTrustScores.reduce((acc, r) => acc + r.trustScorePostFix, 0) / reportTrustScores.length);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 font-mono">
              Persona: HR Analytics Lead
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">Reconciled Analytics & Trust Metrics</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Data-Trust Scorecards & Natural-Language Analytical Engine
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Evaluate real-time executive report data-trust percentages before vs. after approved golden records.
            Query live multi-system records with lineage and confidence citations.
          </p>
        </div>

        {/* Global Trust Scorecard Widget */}
        <div className="flex items-center gap-4 bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Unreconciled Trust</div>
            <div className="text-2xl font-extrabold text-amber-400 font-mono">{avgPreTrust}%</div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider">Reconciled Truth</div>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono">{avgPostTrust}%</div>
          </div>
        </div>
      </div>

      {/* Live Natural-Language Query Engine ("Ask OneTruth Analytics") */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-700" />
            <h2 className="text-base font-bold text-slate-900">
              Live Natural-Language Query Engine ("Ask OneTruth Analytics")
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            Real Multi-System In-Memory Query Execution
          </span>
        </div>

        {/* Query Input Bar */}
        <form onSubmit={(e) => { e.preventDefault(); handleRunQuery(); }} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={userQuery}
              onChange={(e) => setUserQuery(e.target.value)}
              placeholder="Ask an analytical question across Core HR, Payroll, Learning & Directory..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-xl text-xs shadow transition-all flex items-center gap-1.5 shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Query Engine</span>
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 font-medium text-[11px]">Recommended Prompts:</span>
          <button
            onClick={() => handleRunQuery('How many terminated leavers still have active payroll or directory access?')}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] transition-colors"
          >
            Terminated leavers with active access?
          </button>
          <button
            onClick={() => handleRunQuery('How many active employees in Dubai?')}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] transition-colors"
          >
            Active employees in Dubai?
          </button>
          <button
            onClick={() => handleRunQuery('What is the active headcount in Flight Operations?')}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] transition-colors"
          >
            Flight Operations headcount?
          </button>
          <button
            onClick={() => handleRunQuery('Compare active headcount across core_hr vs payroll')}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] transition-colors"
          >
            Compare core_hr vs payroll?
          </button>
        </div>

        {/* 3-Part Output Card */}
        {activeQueryResult && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
            
            {/* 1. Raw Unreconciled Answer */}
            <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-amber-900 font-bold uppercase tracking-wider text-[11px]">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                <span>1. Raw Unreconciled Answer</span>
              </div>
              <p className="text-slate-700 leading-relaxed font-sans">
                {activeQueryResult.rawUnreconciledAnswer}
              </p>
            </div>

            {/* 2. Reconciled OneTruth Answer */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
              <div className="flex items-center gap-1.5 text-emerald-900 font-bold uppercase tracking-wider text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>2. Reconciled OneTruth Truth</span>
              </div>
              <p className="text-slate-900 font-medium leading-relaxed font-sans">
                {activeQueryResult.reconciledOneTruthAnswer}
              </p>
            </div>

            {/* 3. Exact Source Lineage Citation */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-800 uppercase tracking-wider">
                <span>3. Lineage Citation</span>
                <span className="font-mono text-emerald-700">{activeQueryResult.confidenceScore}% Confidence</span>
              </div>
              <p className="text-slate-600 font-mono text-[11px] leading-relaxed">
                {activeQueryResult.lineageCitation}
              </p>
            </div>

          </div>
        )}
      </div>

      {/* Report Data-Trust Scorecards Table & Bar Chart */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Statutory & Executive Report Data-Trust Comparison (Pre vs. Post Fixes)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Algorithmic measurement of downstream integrity across key Emirates Group reporting obligations
          </p>
        </div>

        {/* Recharts Visualization */}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                formatter={(val: any) => [`${val}%`, 'Trust Score']}
              />
              <Legend />
              <Bar dataKey="preFixScore" name="Unreconciled Trust Score" fill="#C69C6D" radius={[4, 4, 0, 0]} />
              <Bar dataKey="postFixScore" name="OneTruth Reconciled Score" fill="#D71921" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Breakdown Table */}
        <div className="overflow-x-auto pt-4 border-t border-slate-100">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
                <th className="py-2.5 px-3">Report Name</th>
                <th className="py-2.5 px-3">Regulatory Category</th>
                <th className="py-2.5 px-3">Anomalies Detected</th>
                <th className="py-2.5 px-3">Pre-Fix Trust</th>
                <th className="py-2.5 px-3">Post-Fix Trust</th>
                <th className="py-2.5 px-3">Key Risk Mitigated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reportTrustScores.map((rep, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-900">{rep.reportName}</td>
                  <td className="py-3 px-3 text-slate-600">{rep.governingCategory}</td>
                  <td className="py-3 px-3 font-mono font-bold text-red-700">{rep.anomalousRecords}</td>
                  <td className="py-3 px-3 font-mono font-bold text-amber-600">{rep.trustScorePreFix}%</td>
                  <td className="py-3 px-3 font-mono font-extrabold text-emerald-600">{rep.trustScorePostFix}%</td>
                  <td className="py-3 px-3 text-slate-500 text-[11px]">{rep.keyRisk}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
