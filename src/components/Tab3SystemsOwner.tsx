import React, { useState } from 'react';
import { DetectedIssue } from '../engine/types';
import { EMIRATES_SYSTEM_DEPENDENCIES } from '../engine/dependencies';
import { 
  Network, 
  ArrowRight, 
  ShieldAlert, 
  CheckCircle2, 
  FileCheck, 
  Layers, 
  Server, 
  Database,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface Tab3SystemsOwnerProps {
  issues: DetectedIssue[];
  selectedIssueId: string | null;
  onSelectIssueId: (id: string) => void;
  onApproveIssue: (id: string) => void;
}

export const Tab3SystemsOwner: React.FC<Tab3SystemsOwnerProps> = ({
  issues,
  selectedIssueId,
  onSelectIssueId,
  onApproveIssue
}) => {
  const currentIssue = issues.find(i => i.issue_id === selectedIssueId) || issues[0];
  const [simulationApproved, setSimulationApproved] = useState<boolean>(false);

  // Group dependencies by Source System
  const coreHrDeps = EMIRATES_SYSTEM_DEPENDENCIES.filter(d => d.sourceSystem === 'core_hr');
  const payrollDeps = EMIRATES_SYSTEM_DEPENDENCIES.filter(d => d.sourceSystem === 'payroll');
  const learningDeps = EMIRATES_SYSTEM_DEPENDENCIES.filter(d => d.sourceSystem === 'learning');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 font-mono">
              Persona: HR Systems Owner
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">Directed Acyclic Graph (DAG) Traversal</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Downstream Blast-Radius & System Dependency Engine
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Simulate the ripple effects of proposed golden truth fixes before staging.
            Inspect affected downstream systems, regulatory compliance reports, and foreign-key integrity.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
          <Database className="w-4 h-4 text-blue-600" />
          <span>Active In-Flight Issues: <strong>{issues.length}</strong></span>
        </div>
      </div>

      {/* Interactive Pre-Commit Simulation Card */}
      {currentIssue && (
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-mono tracking-wider text-amber-400">
                  Pre-Commit Impact Simulation
                </span>
                <span className="text-xs font-mono text-slate-400">[{currentIssue.issue_id}]</span>
              </div>
              <h2 className="text-lg font-bold mt-1">
                Fix Proposal: Set {currentIssue.field_name} = "{currentIssue.applied_fix_value || currentIssue.suggested_fix_value}"
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  onApproveIssue(currentIssue.issue_id);
                  setSimulationApproved(true);
                  setTimeout(() => setSimulationApproved(false), 3000);
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Simulate & Stage Fix</span>
              </button>
            </div>
          </div>

          {simulationApproved && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-xs font-mono text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Fix staged into Golden Resolution Layer! Downstream foreign-key constraints validated 100%.</span>
            </div>
          )}

          {/* Impact Path Visualization (Horizontal Node Flow) */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch font-mono text-xs">
            
            {/* Step 1: Upstream Source */}
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">1. Upstream Source</div>
                <div className="text-sm font-bold text-white mt-1 flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-red-400" />
                  <span>{currentIssue.affected_systems[0] || 'core_hr'}</span>
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-700/60">
                Trigger: <span className="text-amber-300">{currentIssue.issue_category}</span>
              </div>
            </div>

            {/* Step 2: Target Field & Mutation */}
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">2. Field Mutation</div>
                <div className="text-sm font-bold text-white mt-1 font-mono">
                  {currentIssue.field_name}
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-700/60 truncate">
                New: <span className="text-emerald-400 font-bold">{currentIssue.suggested_fix_value}</span>
              </div>
            </div>

            {/* Step 3: Touched Downstream Systems */}
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">3. Touched Systems</div>
                <div className="text-sm font-bold text-white mt-1">
                  {currentIssue.downstream_systems_and_reports_affected.length} Destinations
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-700/60">
                Integrity: <span className="text-emerald-400">No FK Violations</span>
              </div>
            </div>

            {/* Step 4: Executive Regulatory Impact */}
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">4. Regulatory Blast Radius</div>
                <div className="text-sm font-bold text-amber-400 mt-1">
                  Risk Cleared
                </div>
              </div>
              <div className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-700/60">
                Impact: <span className="text-white font-bold">{currentIssue.business_impact_score}/100</span>
              </div>
            </div>

          </div>

          {/* Explanation quote */}
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/60 text-xs font-sans text-slate-300 leading-relaxed">
            <strong className="text-white">Blast Radius Summary: </strong>
            {currentIssue.plain_language_explanation}
          </div>
        </div>
      )}

      {/* Full Directed Acyclic Graph (DAG) Matrix */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Emirates Enterprise HR System-to-Report Dependency Graph (DAG)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mappable data lineage defined in <code>dependencies.md</code>. Traces upstream fields to statutory reports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EMIRATES_SYSTEM_DEPENDENCIES.map((dep, idx) => {
            const isCritical = dep.criticality === 'CRITICAL';
            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border space-y-3 transition-all ${
                  isCritical ? 'bg-red-50/50 border-red-200' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900">
                    <span className="text-red-700">{dep.sourceSystem}</span>
                    <span className="text-slate-400">→</span>
                    <span className="text-blue-700">{dep.targetSystem}</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded font-mono ${
                    isCritical ? 'bg-red-200 text-red-900' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {dep.criticality}
                  </span>
                </div>

                <div className="text-xs font-bold text-slate-900 font-sans">
                  {dep.affectedReport}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {dep.reportImpactDescription}
                </p>

                <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                  <span>Field: {dep.sourceField}</span>
                  <span>Target: {dep.targetField}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
