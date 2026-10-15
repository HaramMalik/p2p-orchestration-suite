import React, { useState } from 'react';
import { P2PRequest, LanguageType } from '../types';
import { TEST_SET_REQUESTS } from '../data/mockData';
import { generateCSVExport, downloadCSV } from '../utils/csvParser';
import { ShieldCheck, Download, CheckCircle2, AlertTriangle, XCircle, ArrowUpRight, History, Lock, UserCheck } from 'lucide-react';

interface Tab3OpsWorkbenchProps {
  activeRequests: P2PRequest[];
  onUpdateRequest: (updated: P2PRequest) => void;
  language: LanguageType;
}

export const Tab3OpsWorkbench: React.FC<Tab3OpsWorkbenchProps> = ({ activeRequests, onUpdateRequest, language }) => {
  const [selectedReqId, setSelectedReqId] = useState<string>(TEST_SET_REQUESTS[0].id);
  const [auditModalOpen, setAuditModalOpen] = useState<boolean>(false);
  const [auditLogs, setAuditLogs] = useState<{ id: string; action: string; actor: string; timestamp: string }[]>([
    { id: 'ADT-901', action: 'Verified & Advanced TST-502 to Step 5', actor: 'Fatima Al-Zahra (HR Specialist)', timestamp: '2026-10-14 11:20' }
  ]);
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Combine test set requests with active requests for evaluation
  const allQueue = [...activeRequests, ...TEST_SET_REQUESTS];
  const currentReq = allQueue.find(r => r.id === selectedReqId) || allQueue[0];

  const handleExportTestSetCSV = () => {
    const exportData = allQueue.map(r => ({
      request_id: r.id,
      request_type: r.type,
      department: r.department,
      current_step: r.currentStep,
      predicted_outcome: r.predictedOutcome,
      risk_probability: `${r.riskProbability}%`,
      evidence_citation: r.evidenceCitation
    }));
    const csv = generateCSVExport(exportData);
    downloadCSV('emirates_p2p_test_set_predictions.csv', csv);
    setSuccessBanner('Successfully exported Test Set Predictions CSV for judges!');
  };

  const handleHitlAction = (actionType: 'advance' | 'return' | 'escalate') => {
    if (!currentReq) return;

    let updatedStep = currentReq.currentStep;
    let updatedStatus = currentReq.status;
    let actionLabel = '';

    if (actionType === 'advance' && updatedStep < 6) {
      updatedStep += 1;
      actionLabel = `Verified & Advanced to Step ${updatedStep}`;
    } else if (actionType === 'return') {
      updatedStatus = 'Returned';
      actionLabel = 'Returned to Line Manager with Pre-Filled Fix Note';
    } else {
      actionLabel = 'Escalated SLA Bottleneck to Team Lead';
    }

    const updated: P2PRequest = {
      ...currentReq,
      currentStep: updatedStep,
      status: updatedStatus,
      history: [
        ...currentReq.history,
        {
          step: updatedStep,
          stepName: `Step ${updatedStep} Review`,
          actor: 'Senior HR Ops Specialist (HITL)',
          action: actionType === 'return' ? 'Returned' : 'Approved',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          notes: actionLabel
        }
      ]
    };

    onUpdateRequest(updated);
    setAuditLogs(prev => [
      { id: `ADT-${Date.now()}`, action: `${actionLabel} (${currentReq.id})`, actor: 'Authorized Human HR Actor', timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) },
      ...prev
    ]);
    setSuccessBanner(`HITL Action executed successfully on ${currentReq.id}: ${actionLabel}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header & Guardrail Badge */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {language === 'en' ? 'HR Ops Workbench & Risk Predictor' : 'منصة عمليات الموارد البشرية وتنبؤ المخاطر'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            {language === 'en'
              ? 'Evaluate in-flight requests and judge test sets with explainable ML risk scoring and mandatory Human-in-the-Loop (HITL) governance.'
              : 'تقييم الطلبات الجارية واختبارات الحكام مع تسجيل المخاطر وحوكمة العنصر البشري.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3.5 py-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-amber-900 text-xs font-semibold shadow-sm">
            <Lock className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Guardrail Active: AI Recommends & Predicts Only — Final Approval Locked to Human</span>
          </div>

          <button
            onClick={handleExportTestSetCSV}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow transition-all whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Export Test Set Predictions (CSV)</span>
          </button>
        </div>
      </div>

      {successBanner && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between text-emerald-800 text-sm shadow-sm">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span className="font-medium">{successBanner}</span>
          </div>
          <button onClick={() => setSuccessBanner(null)} className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 underline">
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Table / Queue (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
              {language === 'en' ? 'In-Flight Risk Queue & Judge Test Set' : 'قائمة مخاطر الطلبات الجارية'}
            </div>
            <span className="text-xs text-slate-500">{allQueue.length} Requests Total</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50/50">
                  <th className="py-3 px-4">ID & Type</th>
                  <th className="py-3 px-4">Department</th>
                  <th className="py-3 px-4">Step & SLA</th>
                  <th className="py-3 px-4">Predicted Outcome</th>
                  <th className="py-3 px-4 text-right">Risk Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {allQueue.map((req) => {
                  const isSelected = req.id === selectedReqId;
                  return (
                    <tr
                      key={req.id}
                      onClick={() => setSelectedReqId(req.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-red-50/80 font-semibold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 px-4">
                        <div className="font-bold font-mono text-red-700">{req.id}</div>
                        <div className="text-slate-900 font-medium mt-0.5">{req.type}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{req.department}</td>
                      <td className="py-3 px-4">
                        <div>Step {req.currentStep} of 6</div>
                        <div className="text-[11px] text-slate-500">{req.elapsedHours}h elapsed</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                          req.predictedOutcome.includes('On-Time') ? 'bg-emerald-100 text-emerald-800' :
                          req.predictedOutcome.includes('Delayed') ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {req.predictedOutcome}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className={`font-bold font-mono ${
                          req.riskProbability > 75 ? 'text-red-600' : req.riskProbability > 40 ? 'text-amber-600' : 'text-emerald-600'
                        }`}>
                          {req.riskProbability}%
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Detail Inspector & HITL Bar (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6 sticky top-24">
          
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-red-700 bg-red-50 px-2 py-0.5 rounded">
                Inspector View
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-1">{currentReq.id}: {currentReq.positionTitle}</h2>
            </div>
            <button
              onClick={() => setAuditModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
            >
              <History className="w-3.5 h-3.5" />
              <span>Audit Log</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase tracking-wider">Assigned Team</div>
                <div className="text-xs font-bold text-slate-900 mt-1">{currentReq.assignedTeam}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] text-slate-500 uppercase tracking-wider">Current Status</div>
                <div className="text-xs font-bold text-slate-900 mt-1">{currentReq.status} (Step {currentReq.currentStep})</div>
              </div>
            </div>

            {/* Mandatory Evidence Trail */}
            <div className="p-4 bg-red-50/50 border border-red-200 rounded-xl space-y-2">
              <div className="text-xs font-bold text-red-900 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-700" />
                <span>Deterministic Evidence Trail</span>
              </div>
              <p className="text-xs text-red-800 font-mono leading-relaxed">{currentReq.evidenceCitation}</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-[11px] text-slate-500">Business Justification</div>
              <p className="text-xs text-slate-700 mt-1 italic">"{currentReq.justification}"</p>
            </div>

            {/* Human-in-the-Loop Decision Bar */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                {language === 'en' ? 'Human-in-the-Loop (HITL) Decision Bar' : 'قرار العنصر البشري في الحلقة'}
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleHitlAction('advance')}
                  className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow transition-colors flex flex-col items-center justify-center text-center gap-1"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Verify & Advance</span>
                </button>
                <button
                  onClick={() => handleHitlAction('return')}
                  className="px-3 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-semibold shadow transition-colors flex flex-col items-center justify-center text-center gap-1"
                >
                  <XCircle className="w-4 h-4" />
                  <span>Return to Manager</span>
                </button>
                <button
                  onClick={() => handleHitlAction('escalate')}
                  className="px-3 py-2.5 bg-red-700 hover:bg-red-800 text-white rounded-xl text-xs font-semibold shadow transition-colors flex flex-col items-center justify-center text-center gap-1"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Escalate SLA</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Audit Trail Modal */}
      {auditModalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-red-700" />
                <h3 className="text-base font-bold text-slate-900">Immutable HITL Audit Trail</h3>
              </div>
              <button
                onClick={() => setAuditModalOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-900 font-semibold"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <div className="font-bold text-slate-900">{log.action}</div>
                  <div className="text-slate-500 mt-1 flex items-center justify-between">
                    <span>Actor: {log.actor}</span>
                    <span className="font-mono">{log.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
