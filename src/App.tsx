import React, { useState, useMemo } from 'react';
import { 
  CoreHRRecord, 
  PayrollRecord, 
  LearningRecord, 
  AccessDirectoryRecord,
  GoldenEntity,
  DetectedIssue,
  AuditRecord
} from './engine/types';
import { generateInitialEmiratesDatasets } from './engine/rawDatasets';
import { resolveEntities, detectAnomalies, calculateReportTrustScores } from './engine/reconciliationEngine';
import { serializeToCSV, downloadFile } from './engine/csvParser';
import { OneTruthNavbar, PersonaType, OneTruthTab } from './components/OneTruthNavbar';
import { Tab1StewardWorkbench } from './components/Tab1StewardWorkbench';
import { Tab2EntityResolution } from './components/Tab2EntityResolution';
import { Tab3SystemsOwner } from './components/Tab3SystemsOwner';
import { Tab4AnalyticsLead } from './components/Tab4AnalyticsLead';
import { Tab5DataPackUploader } from './components/Tab5DataPackUploader';
import { Tab6AuditAndArch } from './components/Tab6AuditAndArch';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  // 1. Raw Multi-System Datasets State
  const [initialData] = useState(() => generateInitialEmiratesDatasets());
  const [coreHR, setCoreHR] = useState<CoreHRRecord[]>(initialData.coreHR);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(initialData.payroll);
  const [learning, setLearning] = useState<LearningRecord[]>(initialData.learning);
  const [accessDirectory, setAccessDirectory] = useState<AccessDirectoryRecord[]>(initialData.accessDirectory);

  // 2. Navigation State
  const [currentPersona, setCurrentPersona] = useState<PersonaType>('steward');
  const [activeTab, setActiveTab] = useState<OneTruthTab>('workbench');
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 3. Audit Logs State (Chronological & Tamper-Proof)
  const [auditLogs, setAuditLogs] = useState<AuditRecord[]>([
    {
      audit_id: 'ADT-0001',
      issue_id: 'ISS-0001',
      unified_entity_id: 'ENT-0015',
      action: 'APPROVED',
      field_name: 'account_status',
      previous_value: 'Active',
      new_value: 'Disabled',
      actor_name: 'Fatima Al-Mansoori',
      actor_role: 'HR Data Steward',
      timestamp: '2026-10-15 08:30:12',
      evidence_snapshot: 'Terminated employee revoked from DXB-T3-Airside badge access.'
    }
  ]);

  // 4. In-Memory Issue Overrides State
  const [issueOverrides, setIssueOverrides] = useState<Record<string, { status: any; appliedValue?: string }>>({
    'ISS-0001': { status: 'Approved', appliedValue: 'Disabled' }
  });

  // 5. Live Algorithmic Computation: Entity Resolution, Anomaly Detection & Trust Scoring
  const { goldenEntities, issues, reportTrustScores, summary } = useMemo(() => {
    // A. Entity Resolution
    const resolvedGoldens = resolveEntities(coreHR, payroll, learning, accessDirectory);

    // B. Detect Anomalies & Inconsistencies
    const rawIssues = detectAnomalies(resolvedGoldens, coreHR, payroll, learning, accessDirectory);

    // Merge any human approval overrides
    const computedIssues = rawIssues.map(issue => {
      const override = issueOverrides[issue.issue_id];
      if (override) {
        return {
          ...issue,
          human_approval_status: override.status,
          applied_fix_value: override.appliedValue || issue.suggested_fix_value
        };
      }
      return issue;
    });

    // C. Calculate Report Trust Scores
    const trustScores = calculateReportTrustScores(computedIssues, resolvedGoldens.length);

    // D. Summary Metrics
    const p1Count = computedIssues.filter(i => i.priority_rank === 'P1-Critical' && i.human_approval_status !== 'Approved').length;
    const p2Count = computedIssues.filter(i => i.priority_rank === 'P2-High' && i.human_approval_status !== 'Approved').length;
    const p3Count = computedIssues.filter(i => i.priority_rank === 'P3-Medium' && i.human_approval_status !== 'Approved').length;
    const p4Count = computedIssues.filter(i => i.priority_rank === 'P4-Low' && i.human_approval_status !== 'Approved').length;
    const overallTrust = Math.round(trustScores.reduce((acc, r) => acc + r.trustScorePostFix, 0) / trustScores.length);

    return {
      goldenEntities: resolvedGoldens,
      issues: computedIssues,
      reportTrustScores: trustScores,
      summary: {
        totalEntitiesResolved: resolvedGoldens.length,
        totalRawRecordsAnalyzed: coreHR.length + payroll.length + learning.length + accessDirectory.length,
        totalAnomaliesDetected: computedIssues.length,
        p1CriticalCount: p1Count,
        p2HighCount: p2Count,
        p3MediumCount: p3Count,
        p4LowCount: p4Count,
        overallDataTrustScore: overallTrust
      }
    };
  }, [coreHR, payroll, learning, accessDirectory, issueOverrides]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Human-in-the-Loop Handlers
  const handleApproveIssue = (issueId: string, customValue?: string) => {
    const issue = issues.find(i => i.issue_id === issueId);
    if (!issue) return;

    const finalVal = customValue || issue.suggested_fix_value;
    const actionType = customValue ? 'OVERRIDDEN' : 'APPROVED';

    setIssueOverrides(prev => ({
      ...prev,
      [issueId]: {
        status: customValue ? 'Overridden' : 'Approved',
        appliedValue: finalVal
      }
    }));

    const newAudit: AuditRecord = {
      audit_id: `ADT-${String(auditLogs.length + 1).padStart(4, '0')}`,
      issue_id: issue.issue_id,
      unified_entity_id: issue.unified_entity_id,
      action: actionType,
      field_name: issue.field_name,
      previous_value: JSON.stringify(issue.conflicting_values),
      new_value: finalVal,
      actor_name: currentPersona === 'steward' ? 'Fatima Al-Mansoori' : 'Mansoor Al-Nuaimi',
      actor_role: currentPersona === 'steward' ? 'HR Data Steward' : 'HR Systems Owner',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      evidence_snapshot: issue.plain_language_explanation
    };

    setAuditLogs(prev => [newAudit, ...prev]);
    showToast(`Staged fix for ${issueId} (${issue.field_name} = ${finalVal}) into Golden Resolution Layer`);
  };

  const handleRejectIssue = (issueId: string) => {
    const issue = issues.find(i => i.issue_id === issueId);
    if (!issue) return;

    setIssueOverrides(prev => ({
      ...prev,
      [issueId]: { status: 'Rejected' }
    }));

    const newAudit: AuditRecord = {
      audit_id: `ADT-${String(auditLogs.length + 1).padStart(4, '0')}`,
      issue_id: issue.issue_id,
      unified_entity_id: issue.unified_entity_id,
      action: 'REJECTED',
      field_name: issue.field_name,
      previous_value: JSON.stringify(issue.conflicting_values),
      new_value: 'REJECTED_FALSE_POSITIVE',
      actor_name: 'Fatima Al-Mansoori',
      actor_role: 'HR Data Steward',
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      evidence_snapshot: 'Steward verified as legitimate operational exception.'
    };

    setAuditLogs(prev => [newAudit, ...prev]);
    showToast(`Issue ${issueId} flagged as Rejected / False Positive in audit log.`);
  };

  const handleBatchApproveCritical = () => {
    const highConfIssues = issues.filter(
      i => i.confidence_score >= 95 && i.human_approval_status === 'Pending Review'
    );

    if (highConfIssues.length === 0) {
      showToast('No pending high-confidence issues remaining.');
      return;
    }

    const newOverrides = { ...issueOverrides };
    const newAudits: AuditRecord[] = [];

    highConfIssues.forEach((issue, idx) => {
      newOverrides[issue.issue_id] = {
        status: 'Approved',
        appliedValue: issue.suggested_fix_value
      };

      newAudits.push({
        audit_id: `ADT-${String(auditLogs.length + idx + 1).padStart(4, '0')}`,
        issue_id: issue.issue_id,
        unified_entity_id: issue.unified_entity_id,
        action: 'APPROVED',
        field_name: issue.field_name,
        previous_value: JSON.stringify(issue.conflicting_values),
        new_value: issue.suggested_fix_value,
        actor_name: 'Batch Consensus Resolver (HITL)',
        actor_role: 'HR Data Steward',
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        evidence_snapshot: issue.plain_language_explanation
      });
    });

    setIssueOverrides(newOverrides);
    setAuditLogs(prev => [...newAudits, ...prev]);
    showToast(`Batch approved ${highConfIssues.length} high-confidence issues! Trust score updated.`);
  };

  // Live Dataset Mutators
  const handleUpdateCoreHRRecord = (updated: CoreHRRecord) => {
    setCoreHR(prev => prev.map(c => c.emp_id === updated.emp_id ? updated : c));
    showToast(`Updated Core HR record ${updated.emp_id}. Algorithmic engine recalculated!`);
  };

  const handleInjectBrokenRecord = () => {
    const newEmpId = `EK-${Math.floor(2000 + Math.random() * 8999)}`;
    const newChr: CoreHRRecord = {
      emp_id: newEmpId,
      full_name: 'Capt. Tariq Al-Maktoum',
      dob: '1982-05-18',
      nationality: 'United Arab Emirates',
      department: 'Flight Operations',
      job_code: 'CAP-A380',
      grade: 'EK-G11',
      location: 'DXB-T3',
      hire_date: '2015-02-01',
      status: 'Terminated',
      termination_date: '2026-09-01',
      manager_id: 'EK-1001',
      last_updated: '2026-10-14'
    };

    const newAD: AccessDirectoryRecord = {
      ad_guid: `AD-${Math.floor(9000 + Math.random() * 999)}`,
      username: 'tariq.almaktoum',
      display_name: 'Tariq Al Maktoum',
      email: 'tariq.almaktoum@emirates.com',
      department: 'Flight Operations',
      account_status: 'Active', // CRITICAL GHOST SECURITY BREACH
      badge_access_zone: 'DXB-T3-Airside',
      last_login_date: '2026-10-15',
      linked_emp_id: newEmpId
    };

    setCoreHR(prev => [newChr, ...prev]);
    setAccessDirectory(prev => [newAD, ...prev]);
    setActiveTab('workbench');
    showToast(`Injected broken record ${newEmpId} with active airside access. Detected as critical security risk!`);
  };

  const handleResetDatasets = () => {
    const fresh = generateInitialEmiratesDatasets();
    setCoreHR(fresh.coreHR);
    setPayroll(fresh.payroll);
    setLearning(fresh.learning);
    setAccessDirectory(fresh.accessDirectory);
    setIssueOverrides({});
    showToast('Datasets reset to baseline 250 Emirates employee entities.');
  };

  // 1-Click Judge Scoring CSV Exporter
  const handleExportJudgeCSV = () => {
    const exportRows = issues.map(iss => ({
      issue_id: iss.issue_id,
      unified_entity_id: iss.unified_entity_id,
      matched_source_ids: iss.matched_source_ids,
      issue_category: iss.issue_category,
      affected_systems: iss.affected_systems.join(';'),
      field_name: iss.field_name,
      conflicting_values: JSON.stringify(iss.conflicting_values),
      suggested_fix_value: iss.applied_fix_value || iss.suggested_fix_value,
      confidence_score: iss.confidence_score,
      priority_rank: iss.priority_rank,
      business_impact_score: iss.business_impact_score,
      plain_language_explanation: iss.plain_language_explanation,
      downstream_systems_and_reports_affected: iss.downstream_systems_and_reports_affected.join(';'),
      human_approval_status: iss.human_approval_status
    }));

    const csvText = serializeToCSV(exportRows);
    downloadFile('emirates_onetruth_judge_evaluation_output.csv', csvText);
    showToast('Downloaded automated-scoring judge test-set CSV!');
  };

  const handleUploadCustomData = (
    newCore?: CoreHRRecord[],
    newPay?: PayrollRecord[],
    newLrn?: LearningRecord[],
    newAd?: AccessDirectoryRecord[]
  ) => {
    if (newCore) setCoreHR(newCore);
    if (newPay) setPayroll(newPay);
    if (newLrn) setLearning(newLrn);
    if (newAd) setAccessDirectory(newAd);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-red-700 selection:text-white">
      
      {/* Top Navbar */}
      <OneTruthNavbar
        currentPersona={currentPersona}
        setCurrentPersona={setCurrentPersona}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalAnomalies={summary.totalAnomaliesDetected}
        criticalP1Count={summary.p1CriticalCount}
        overallTrustScore={summary.overallDataTrustScore}
        onExportJudgeCSV={handleExportJudgeCSV}
        onOpenUploadModal={() => setActiveTab('uploader')}
      />

      {/* Global Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-slate-700 text-xs font-semibold animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Tab Views */}
      <main className="flex-1 pb-16">
        {activeTab === 'workbench' && (
          <Tab1StewardWorkbench
            issues={issues}
            goldenEntities={goldenEntities}
            onApproveIssue={handleApproveIssue}
            onRejectIssue={handleRejectIssue}
            onBatchApproveCritical={handleBatchApproveCritical}
            selectedIssueId={selectedIssueId}
            onSelectIssueId={(id) => setSelectedIssueId(id)}
          />
        )}

        {activeTab === 'entity_matcher' && (
          <Tab2EntityResolution
            goldenEntities={goldenEntities}
            coreHR={coreHR}
            payroll={payroll}
            onUpdateCoreHRRecord={handleUpdateCoreHRRecord}
            onInjectBrokenRecord={handleInjectBrokenRecord}
            onResetDatasets={handleResetDatasets}
          />
        )}

        {activeTab === 'blast_radius' && (
          <Tab3SystemsOwner
            issues={issues}
            selectedIssueId={selectedIssueId}
            onSelectIssueId={(id) => setSelectedIssueId(id)}
            onApproveIssue={handleApproveIssue}
          />
        )}

        {activeTab === 'analytics' && (
          <Tab4AnalyticsLead
            reportTrustScores={reportTrustScores}
            coreHR={coreHR}
            payroll={payroll}
            accessDirectory={accessDirectory}
            goldenEntities={goldenEntities}
            issues={issues}
          />
        )}

        {activeTab === 'uploader' && (
          <Tab5DataPackUploader
            issues={issues}
            onUploadCustomData={handleUploadCustomData}
            onExportJudgeCSV={handleExportJudgeCSV}
            onResetDatasets={handleResetDatasets}
          />
        )}

        {activeTab === 'audit_arch' && (
          <Tab6AuditAndArch
            auditLogs={auditLogs}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-6 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div>Emirates OneTruth Engine · Entity Resolution, Anomaly Detection & Impact Analysis</div>
          <div className="text-slate-500">Staged in Golden Resolution Layer · Zero External Data Retention</div>
        </div>
      </footer>

    </div>
  );
}
