import React, { useState } from 'react';
import { DetectedIssue, GoldenEntity, PriorityRank, IssueCategory, ApprovalStatus } from '../engine/types';
import { 
  ShieldAlert, 
  CheckCircle2, 
  XCircle, 
  Edit3, 
  AlertTriangle, 
  ArrowRight, 
  Lock, 
  Sparkles, 
  SlidersHorizontal,
  Search,
  Check,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

interface Tab1StewardWorkbenchProps {
  issues: DetectedIssue[];
  goldenEntities: GoldenEntity[];
  onApproveIssue: (issueId: string, customValue?: string) => void;
  onRejectIssue: (issueId: string) => void;
  onBatchApproveCritical: () => void;
  selectedIssueId: string | null;
  onSelectIssueId: (id: string) => void;
}

export const Tab1StewardWorkbench: React.FC<Tab1StewardWorkbenchProps> = ({
  issues,
  goldenEntities,
  onApproveIssue,
  onRejectIssue,
  onBatchApproveCritical,
  selectedIssueId,
  onSelectIssueId
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [filterPriority, setFilterPriority] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [overrideModalOpen, setOverrideModalOpen] = useState<boolean>(false);
  const [customOverrideValue, setCustomOverrideValue] = useState<string>('');

  const currentIssue = issues.find(i => i.issue_id === selectedIssueId) || issues[0];
  const matchedEntity = goldenEntities.find(g => g.unified_entity_id === currentIssue?.unified_entity_id);

  // Filter issues
  const filteredIssues = issues.filter(issue => {
    if (filterCategory !== 'ALL' && issue.issue_category !== filterCategory) return false;
    if (filterPriority !== 'ALL' && issue.priority_rank !== filterPriority) return false;
    if (filterStatus !== 'ALL' && issue.human_approval_status !== filterStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = issue.issue_id.toLowerCase().includes(q);
      const matchEntity = issue.unified_entity_id.toLowerCase().includes(q);
      const matchExplain = issue.plain_language_explanation.toLowerCase().includes(q);
      const matchSources = issue.matched_source_ids.toLowerCase().includes(q);
      if (!matchId && !matchEntity && !matchExplain && !matchSources) return false;
    }
    return true;
  });

  const pendingCount = issues.filter(i => i.human_approval_status === 'Pending Review').length;
  const approvedCount = issues.filter(i => i.human_approval_status === 'Approved').length;

  const handleApprove = () => {
    if (!currentIssue) return;
    onApproveIssue(currentIssue.issue_id);
  };

  const handleCustomOverrideSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentIssue || !customOverrideValue.trim()) return;
    onApproveIssue(currentIssue.issue_id, customOverrideValue.trim());
    setOverrideModalOpen(false);
    setCustomOverrideValue('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Banner & Guardrail Notice */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-red-100 text-red-800 font-mono">
              Persona: HR Data Steward
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">Ranked Algorithmic Queue</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Data Steward Reconciliation & Anomaly Workbench
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Real-time cross-system inconsistencies ranked deterministically by Business Impact Score (0–100).
            Review raw system conflicts and resolve golden truth with audit-compliant Human-in-the-Loop oversight.
          </p>
        </div>

        {/* Guardrail Callout & Batch Action */}
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
          <div className="px-3.5 py-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs font-medium flex items-center gap-2 shadow-sm max-w-xs">
            <Lock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Guardrail Enforced:</strong> Approvals stage into Golden Resolution Layer. Zero uncontrolled write-backs.
            </span>
          </div>

          <button
            onClick={onBatchApproveCritical}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-sm transition-all whitespace-nowrap flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Batch Approve High Confidence (&gt;95%)</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-64">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID, Entity, Explanation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-red-700"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700"
          >
            <option value="ALL">All Categories</option>
            <option value="GHOST_RECORD_SECURITY_RISK">Ghost Record / Security Risk</option>
            <option value="DUPLICATE_IDENTITY">Duplicate Identity</option>
            <option value="CROSS_SYSTEM_CONFLICT">Cross-System Conflict</option>
            <option value="INVALID_DICTIONARY_CODE">Invalid Dictionary Code</option>
            <option value="MISSING_CRITICAL_FIELD">Missing Critical Field</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700"
          >
            <option value="ALL">All Priorities</option>
            <option value="P1-Critical">P1 - Critical</option>
            <option value="P2-High">P2 - High</option>
            <option value="P3-Medium">P3 - Medium</option>
            <option value="P4-Low">P4 - Low</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700"
          >
            <option value="ALL">All Statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-slate-500">
          <span>Showing <strong>{filteredIssues.length}</strong> of {issues.length}</span>
          <span className="text-slate-300">|</span>
          <span className="text-amber-600 font-bold">{pendingCount} Pending</span>
          <span className="text-emerald-600 font-bold">{approvedCount} Resolved</span>
        </div>
      </div>

      {/* Main 2-Column Split: Ranked Queue (7 cols) + Side-by-Side Comparison Inspector (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Ranked Issue Queue */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Ranked Anomaly Queue (Impact-Ordered)
            </h2>
            <span className="text-[11px] font-mono text-slate-500">Algorithms: Jaro-Winkler + DAG Impact</span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[720px] overflow-y-auto">
            {filteredIssues.map((issue) => {
              const isSelected = issue.issue_id === selectedIssueId;
              const isP1 = issue.priority_rank === 'P1-Critical';
              const isP2 = issue.priority_rank === 'P2-High';

              return (
                <div
                  key={issue.issue_id}
                  onClick={() => onSelectIssueId(issue.issue_id)}
                  className={`p-4 cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-red-50/70 border-l-4 border-l-red-700 shadow-inner'
                      : 'hover:bg-slate-50/80 border-l-4 border-l-transparent'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-red-700">{issue.issue_id}</span>
                      <span className="font-mono text-[11px] text-slate-500">[{issue.unified_entity_id}]</span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        isP1 ? 'bg-red-100 text-red-800 font-bold' :
                        isP2 ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                      }`}>
                        {issue.priority_rank}
                      </span>
                    </div>

                    <div className="text-right flex items-center gap-2">
                      <div className="text-xs font-bold font-mono text-slate-900">
                        Impact: <span className={issue.business_impact_score > 85 ? 'text-red-700' : 'text-slate-900'}>{issue.business_impact_score}</span>/100
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                        issue.human_approval_status === 'Approved' ? 'bg-emerald-100 text-emerald-800' :
                        issue.human_approval_status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {issue.human_approval_status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-1.5 text-xs font-semibold text-slate-900 line-clamp-1">
                    {issue.issue_category.replace(/_/g, ' ')} · Field: <span className="font-mono text-red-700">{issue.field_name}</span>
                  </div>

                  <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {issue.plain_language_explanation}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                    <span className="truncate max-w-xs">{issue.matched_source_ids}</span>
                    <span>Confidence: {issue.confidence_score}%</span>
                  </div>
                </div>
              );
            })}

            {filteredIssues.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-500">
                No issues match your active filter criteria.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Side-by-Side System Comparison & Truth Evidence Inspector */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-28 space-y-6">
          
          {currentIssue ? (
            <>
              {/* Header */}
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold font-mono text-red-700">{currentIssue.issue_id}</span>
                    <span className="text-[10px] uppercase font-bold tracking-wider bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-mono">
                      {currentIssue.issue_category}
                    </span>
                  </div>
                  <div className="text-xs font-bold font-mono">
                    Impact Score: <span className="text-red-700 text-sm">{currentIssue.business_impact_score}</span>/100
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2">
                  {matchedEntity?.primary_name || currentIssue.unified_entity_id}
                </h3>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  Sources: {currentIssue.matched_source_ids}
                </div>
              </div>

              {/* Side-by-Side Conflicting Raw System Values */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Cross-System Field Comparison ({currentIssue.field_name})
                </div>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  {Object.entries(currentIssue.conflicting_values).map(([sysKey, val]) => (
                    <div key={sysKey} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="font-mono text-slate-600 font-medium">{sysKey}</span>
                      <span className={`font-mono font-bold ${
                        String(val).toLowerCase().includes('term') || String(val).toLowerCase().includes('disab')
                          ? 'text-red-700'
                          : String(val).toLowerCase().includes('act')
                          ? 'text-emerald-700'
                          : 'text-slate-900'
                      }`}>
                        {String(val)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Fix Box */}
              <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-emerald-900 uppercase tracking-wider">
                  <span>Algorithmic Recommended Golden Truth</span>
                  <span className="font-mono">{currentIssue.confidence_score}% Confidence</span>
                </div>
                <div className="text-sm font-extrabold text-emerald-800 font-mono">
                  {currentIssue.applied_fix_value || currentIssue.suggested_fix_value}
                </div>
                <p className="text-xs text-emerald-900/90 leading-relaxed font-sans">
                  {currentIssue.plain_language_explanation}
                </p>
              </div>

              {/* Downstream Blast Radius & Affected Reports */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Downstream Blast Radius (Traversed DAG)
                </div>
                <div className="space-y-1.5">
                  {currentIssue.downstream_systems_and_reports_affected.map((rep, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs flex items-center gap-2 text-slate-800">
                      <ArrowRight className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span className="font-medium">{rep}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Human-in-the-Loop Action Controls */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Human-in-the-Loop (HITL) Decision Bar
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={handleApprove}
                    disabled={currentIssue.human_approval_status === 'Approved'}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                      currentIssue.human_approval_status === 'Approved'
                        ? 'bg-emerald-100 text-emerald-700 cursor-not-allowed'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{currentIssue.human_approval_status === 'Approved' ? 'Approved' : 'Approve Fix'}</span>
                  </button>

                  <button
                    onClick={() => {
                      setCustomOverrideValue(currentIssue.applied_fix_value || currentIssue.suggested_fix_value);
                      setOverrideModalOpen(true);
                    }}
                    className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Override</span>
                  </button>

                  <button
                    onClick={() => onRejectIssue(currentIssue.issue_id)}
                    disabled={currentIssue.human_approval_status === 'Rejected'}
                    className="py-2.5 px-3 bg-red-100 hover:bg-red-200 text-red-800 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select an issue from the ranked queue to inspect side-by-side details.
            </div>
          )}

        </div>

      </div>

      {/* Override Custom Value Modal */}
      {overrideModalOpen && currentIssue && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Custom Value Override (HITL)</h3>
              <button onClick={() => setOverrideModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-xs font-semibold">
                Cancel
              </button>
            </div>

            <form onSubmit={handleCustomOverrideSubmit} className="space-y-4">
              <div className="text-xs text-slate-600">
                You are manually overriding the golden truth value for field <strong className="font-mono text-red-700">{currentIssue.field_name}</strong> on <strong className="font-mono">{currentIssue.unified_entity_id}</strong>.
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Custom Golden Value
                </label>
                <input
                  type="text"
                  value={customOverrideValue}
                  onChange={(e) => setCustomOverrideValue(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-red-700"
                  required
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setOverrideModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-700 text-white text-xs font-semibold rounded-xl hover:bg-red-800 shadow"
                >
                  Apply & Record in Audit Log
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
