import React from 'react';
import { LanguageType } from '../types';
import { PROCESS_STEPS } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { BarChart3, TrendingUp, AlertCircle, RefreshCcw, Layers } from 'lucide-react';

interface Tab4ProcessMiningProps {
  language: LanguageType;
}

export const Tab4ProcessMining: React.FC<Tab4ProcessMiningProps> = ({ language }) => {
  // Chart data comparing Target SLA vs Actual Median vs P90 Dwell Hours across steps
  const dwellChartData = [
    { step: 'Step 1: Submission', targetSla: 2, medianActual: 0.8, p90Actual: 1.5 },
    { step: 'Step 2: HR Ops', targetSla: 16, medianActual: 11.2, p90Actual: 18.4 },
    { step: 'Step 3: Org Design', targetSla: 24, medianActual: 19.8, p90Actual: 31.0 },
    { step: 'Step 4: Finance', targetSla: 36, medianActual: 42.5, p90Actual: 68.2 }, // Bottleneck!
    { step: 'Step 5: VP Sign-Off', targetSla: 24, medianActual: 16.0, p90Actual: 26.5 },
    { step: 'Step 6: HCM Commit', targetSla: 8, medianActual: 2.1, p90Actual: 4.8 },
  ];

  const reworkReasons = [
    { reason: 'Missing Budget / Cost Center Code', count: 412, wastedHours: 1236, percentage: 38 },
    { reason: 'Position Grade Mismatch (>1 band)', count: 325, wastedHours: 1462, percentage: 30 },
    { reason: 'Target Position Occupied without EOS', count: 215, wastedHours: 967, percentage: 20 },
    { reason: 'Incomplete Org Reporting Line', count: 130, wastedHours: 390, percentage: 12 },
  ];

  const teamPerformance = [
    { team: 'HR-Ops-Team-A', requestsProcessed: 1420, avgCycleHours: 8.4, returnRate: '4.2%' },
    { team: 'HR-Ops-Team-B', requestsProcessed: 1280, avgCycleHours: 11.1, returnRate: '7.8%' },
    { team: 'Finance-Desk-1', requestsProcessed: 1100, avgCycleHours: 42.5, returnRate: '14.2%' },
    { team: 'Finance-Desk-2', requestsProcessed: 950, avgCycleHours: 34.0, returnRate: '9.1%' },
    { team: 'Org-Design-Core', requestsProcessed: 2300, avgCycleHours: 19.8, returnRate: '6.4%' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header intro */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {language === 'en' ? 'Event Log Process Mining & Bottleneck Discovery' : 'تعدين سجلات العمليات واكتشاف الاختناقات'}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {language === 'en'
            ? 'Process mining insights derived from 5,000+ Emirates P2P event logs. Analyze dwell times, rework loops, and team variance.'
            : 'رؤى تعدين العمليات المستمدة من سجلات أحداث طيران الإمارات.'}
        </p>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Analyzed Event Logs</div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-mono">4,892</div>
          <div className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" /> 100% Process Traceability
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Average End-to-End Cycle Time</div>
          <div className="text-3xl font-extrabold text-slate-900 mt-2 font-mono">4.2 Days</div>
          <div className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" /> -18% vs Last Quarter
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Primary Bottleneck Step</div>
          <div className="text-lg font-extrabold text-red-700 mt-2">Step 4: Finance Approval</div>
          <div className="text-xs text-red-600 mt-2 font-medium">P90 Dwell: 68.2h (SLA: 36h)</div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Overall Rework / Return Rate</div>
          <div className="text-3xl font-extrabold text-amber-600 mt-2 font-mono">8.4%</div>
          <div className="text-xs text-slate-500 mt-2">Target threshold &lt; 5.0%</div>
        </div>
      </div>

      {/* Dwell Time Chart Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Step Dwell Time vs. Target SLA (Hours)</h2>
            <p className="text-xs text-slate-500 mt-0.5">Comparing target SLAs against actual median and P90 dwell hours across all 6 stages</p>
          </div>
          <span className="text-xs bg-red-50 text-red-700 px-2.5 py-1 rounded-lg font-bold border border-red-200">
            Critical Stall Point: Finance Approval
          </span>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dwellChartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="step" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', color: '#fff', borderRadius: '8px', fontSize: '12px' }} />
              <Legend />
              <Bar dataKey="targetSla" name="Target SLA (h)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
              <Bar dataKey="medianActual" name="Median Actual (h)" fill="#C69C6D" radius={[4, 4, 0, 0]} />
              <Bar dataKey="p90Actual" name="P90 Actual (h)" fill="#D71921" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Rework & Loop-Back Flow Analysis */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <RefreshCcw className="w-5 h-5 text-amber-600" />
            <h2 className="text-base font-bold text-slate-900">Rework & Loop-Back Return Analysis</h2>
          </div>
          <p className="text-xs text-slate-500">Top return reasons causing backward loops and wasted reviewer hours:</p>

          <div className="space-y-3">
            {reworkReasons.map((item, idx) => (
              <div key={idx} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{item.reason}</span>
                  <span className="font-mono font-semibold text-red-700">{item.count} returns ({item.percentage}%)</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-red-700 h-full rounded-full" style={{ width: `${item.percentage}%` }}></div>
                </div>
                <div className="text-[11px] text-slate-500 text-right">Wasted Rework Time: <span className="font-mono font-semibold text-slate-800">{item.wastedHours} hours</span></div>
              </div>
            ))}
          </div>
        </div>

        {/* Team-by-Team Performance Matrix */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">Team Performance & Variance Matrix</h2>
          </div>
          <p className="text-xs text-slate-500">Comparing operational efficiency across different HR and Finance desks:</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
                  <th className="py-2.5 px-3">Team Unit</th>
                  <th className="py-2.5 px-3">Requests Processed</th>
                  <th className="py-2.5 px-3">Avg Cycle (h)</th>
                  <th className="py-2.5 px-3 text-right">Return Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {teamPerformance.map((t, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-3 px-3 font-bold font-mono text-slate-900">{t.team}</td>
                    <td className="py-3 px-3 font-mono text-slate-700">{t.requestsProcessed}</td>
                    <td className="py-3 px-3 font-mono text-slate-700">{t.avgCycleHours}h</td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-amber-600">{t.returnRate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
