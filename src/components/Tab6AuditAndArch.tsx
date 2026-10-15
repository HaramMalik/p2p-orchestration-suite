import React from 'react';
import { AuditRecord } from '../engine/types';
import { History, Server, ShieldCheck, Lock, CheckCircle2, Cloud, Database, ArrowRight } from 'lucide-react';

interface Tab6AuditAndArchProps {
  auditLogs: AuditRecord[];
}

export const Tab6AuditAndArch: React.FC<Tab6AuditAndArchProps> = ({ auditLogs }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-cyan-100 text-cyan-800 font-mono">
              Governance & Architecture
            </span>
            <span className="text-xs text-slate-500">·</span>
            <span className="text-xs text-slate-500 font-medium">Immutable Audit Trail & Enterprise VPC Spec</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Immutable Audit Trail & Emirates Enterprise Deployment Blueprint
          </h1>
          <p className="text-xs text-slate-600 mt-1 max-w-2xl">
            Every human approval, override, and algorithmic resolution is logged immutably.
            Review the non-intrusive containerized deployment blueprint for Emirates Azure UAE North VPC.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs bg-emerald-50 text-emerald-800 px-3.5 py-2 rounded-xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Audit Log Tamper-Proof: <strong>{auditLogs.length} Records</strong></span>
        </div>
      </div>

      {/* Immutable Audit Log Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h2 className="text-base font-bold text-slate-900">Live Human-in-the-Loop Audit Log</h2>
            <p className="text-xs text-slate-500 mt-0.5">Chronological record of approved golden truth resolutions</p>
          </div>
          <span className="text-xs font-mono text-slate-500">ISO 27001 & GCAA Compliant</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
                <th className="py-2.5 px-3">Audit ID</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Entity ID</th>
                <th className="py-2.5 px-3">Field</th>
                <th className="py-2.5 px-3">Previous Value</th>
                <th className="py-2.5 px-3">Approved Value</th>
                <th className="py-2.5 px-3">Actor & Role</th>
                <th className="py-2.5 px-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.audit_id} className="hover:bg-slate-50 font-mono transition-colors">
                  <td className="py-3 px-3 font-bold text-red-700">{log.audit_id}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-900 font-bold">{log.unified_entity_id}</td>
                  <td className="py-3 px-3 text-slate-700">{log.field_name}</td>
                  <td className="py-3 px-3 text-red-600 line-through">{log.previous_value}</td>
                  <td className="py-3 px-3 text-emerald-700 font-bold">{log.new_value}</td>
                  <td className="py-3 px-3 font-sans text-slate-800">
                    <div className="font-semibold text-xs">{log.actor_name}</div>
                    <div className="text-[10px] text-slate-500">{log.actor_role}</div>
                  </td>
                  <td className="py-3 px-3 text-right text-slate-500 text-[11px]">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Emirates Enterprise Deployment Blueprint */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400">Production Infrastructure Spec</span>
          <h2 className="text-xl font-bold mt-1">Emirates Group Azure UAE North / On-Prem VPC Deployment Blueprint</h2>
          <p className="text-xs text-slate-400 mt-1">
            Non-intrusive Golden Record Resolution Layer over 50+ Emirates Group enterprise HR and airline systems
          </p>
        </div>

        {/* Visual Architecture Topology Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2 font-mono text-xs">
          
          {/* Node 1: Ingestion */}
          <div className="p-5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-red-400 font-bold">
              <Database className="w-4 h-4" />
              <span>1. Read-Only Ingestion Mesh</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
              Connects to Oracle Fusion HCM, SAP SuccessFactors, Active Directory, Jeppesen Crew Rostering, and Dubai Airport Security via read-only CDC webhooks and Kafka event topics.
            </p>
            <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-700">Zero Direct Database Writes</div>
          </div>

          {/* Node 2: Resolution Layer */}
          <div className="p-5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Server className="w-4 h-4" />
              <span>2. OneTruth Resolution Engine</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
              Stateless Kubernetes pod cluster running entity resolution, Jaro-Winkler string algorithms, and DAG blast-radius traversal in local Redis cache with sub-second latency.
            </p>
            <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-700">AES-256 Memory Encryption</div>
          </div>

          {/* Node 3: Golden Output */}
          <div className="p-5 rounded-xl bg-slate-800/90 border border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Cloud className="w-4 h-4" />
              <span>3. Staged Golden Data Fabric</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed font-sans">
              Exposes reconciled Golden Employee Entities to downstream data consumers (PowerBI, Central Bank WPS SIF exporter, and Airport Security badge revocation feeds).
            </p>
            <div className="text-[10px] text-slate-500 pt-2 border-t border-slate-700">100% Audit-Trail Enforced</div>
          </div>

        </div>

        {/* Security & Data Privacy Guardrail Box */}
        <div className="p-4 bg-slate-800/60 rounded-xl border border-slate-700 text-xs flex items-start gap-3">
          <Lock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 font-sans">
            <span className="font-bold text-white">UAE Data Privacy Compliance & Guardrail Assurance:</span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              In accordance with UAE Federal Decree-Law No. 45 of 2021 regarding Personal Data Protection (PDPL), all synthetic and production employee PII remains strictly within the Emirates Azure UAE North sovereign region. No external LLMs, third-party cloud services, or unvetted APIs have access to employee payloads.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
