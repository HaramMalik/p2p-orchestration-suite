import React, { useState } from 'react';
import { P2PRequest, RequestType, DepartmentType, IncumbentStatusType, OrgPosition, LanguageType } from '../types';
import { INITIAL_POSITIONS, VALIDATION_RULES } from '../data/mockData';
import { evaluateRequestRisk } from '../utils/predictionEngine';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles, Send, RefreshCw, FileCheck } from 'lucide-react';

interface Tab1SubmissionProps {
  onAddRequest: (newReq: P2PRequest) => void;
  language: LanguageType;
}

export const Tab1Submission: React.FC<Tab1SubmissionProps> = ({ onAddRequest, language }) => {
  const [requestType, setRequestType] = useState<RequestType>('Move Employee');
  const [department, setDepartment] = useState<DepartmentType>('Flight Operations');
  const [targetPositionId, setTargetPositionId] = useState<string>('POS-7702');
  const [positionTitle, setPositionTitle] = useState<string>('First Officer Boeing 777');
  const [grade, setGrade] = useState<string>('G8');
  const [managerPositionId, setManagerPositionId] = useState<string>('POS-7701');
  const [costCenter, setCostCenter] = useState<string>('CC-DXB-991');
  const [effectiveDate, setEffectiveDate] = useState<string>('2026-11-15');
  const [incumbentStatus, setIncumbentStatus] = useState<IncumbentStatusType>('Vacant');
  const [employeeId, setEmployeeId] = useState<string>('EK-90214');
  const [employeeName, setEmployeeName] = useState<string>('Capt. Tariq Al-Maktoum');
  const [employeeGrade, setEmployeeGrade] = useState<string>('G7');
  const [financePreApprovalRef, setFinancePreApprovalRef] = useState<string>('FIN-2026-8891');
  const [justification, setJustification] = useState<string>('Lateral career progression and transition to wide-body B777 operations.');
  const [successBanner, setSuccessBanner] = useState<string | null>(null);

  // Load Bad Submission Example (triggers rule failures)
  const handleLoadBadExample = () => {
    setRequestType('Move Employee');
    setDepartment('Engineering & Maintenance');
    setTargetPositionId('POS-8109'); // Occupied position!
    setPositionTitle('Lead Avionics Engineer');
    setGrade('G9');
    setManagerPositionId('POS-8000');
    setCostCenter('CC-EK-402');
    setEffectiveDate('2026-10-15'); // Too close or past
    setIncumbentStatus('Occupied'); // Occupied target
    setEmployeeId('EK-44102');
    setEmployeeName('Johnathan Smith');
    setEmployeeGrade('G5'); // Grade G5 to G9 delta = +4 grades (exceeds G+1 without waiver)
    setFinancePreApprovalRef(''); // Missing finance pre-approval for large jump
    setJustification('Promotion to Lead Avionics Engineer.');
    setSuccessBanner(null);
  };

  // Auto-Fix Errors
  const handleAutoFix = () => {
    setIncumbentStatus('Vacant');
    setTargetPositionId('POS-8110');
    setGrade('G8');
    setEmployeeGrade('G7'); // Delta +1
    setFinancePreApprovalRef('FIN-2026-AUTO-99');
    setEffectiveDate('2026-11-20');
    setJustification('Auto-corrected grade alignment and selected vacant target position with valid budget pre-approval.');
    setSuccessBanner(null);
  };

  // Real-time Validation Evaluation
  const validateRules = () => {
    const failures: { ruleCode: string; message: string }[] = [];

    // VR-01: Completeness
    if (!costCenter || !justification || (requestType === 'Create Position' && !financePreApprovalRef)) {
      failures.push({ ruleCode: 'VR-01', message: 'Mandatory fields or Finance Budget Code missing.' });
    }

    // VR-02: Grade Alignment
    if (requestType === 'Move Employee') {
      const empNum = parseInt(employeeGrade.replace('G', '')) || 5;
      const posNum = parseInt(grade.replace('G', '')) || 6;
      if (Math.abs(posNum - empNum) > 1 && !financePreApprovalRef) {
        failures.push({ ruleCode: 'VR-02', message: `Grade mismatch: Employee (${employeeGrade}) to Target (${grade}) exceeds +/- 1 band without waiver.` });
      }
    }

    // VR-03: Occupancy & Dependency
    if (requestType === 'Move Employee' && incumbentStatus === 'Occupied') {
      failures.push({ ruleCode: 'VR-03', message: 'Cannot transfer into an Occupied position without a linked outbound EOS request.' });
    }

    // VR-05: Effective Date
    const today = new Date().toISOString().split('T')[0];
    if (effectiveDate < today) {
      failures.push({ ruleCode: 'VR-05', message: 'Effective date cannot be in the past.' });
    }

    return failures;
  };

  const validationFailures = validateRules();
  const isReady = validationFailures.length === 0;
  const readinessScore = Math.max(0, 100 - validationFailures.length * 25);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isReady) return;

    const riskEval = evaluateRequestRisk({
      type: requestType,
      employeeGrade,
      grade,
      incumbentStatus,
      currentStep: 1,
      elapsedHours: 0
    });

    const newRequestId = `REQ-${Math.floor(1100 + Math.random() * 899)}`;
    const newReq: P2PRequest = {
      id: newRequestId,
      type: requestType,
      department,
      targetPositionId,
      positionTitle,
      grade,
      managerPositionId,
      costCenter,
      effectiveDate,
      incumbentStatus,
      employeeId,
      employeeName,
      employeeGrade,
      financePreApprovalRef,
      justification,
      currentStep: 1,
      status: 'In-Flight',
      elapsedHours: 0.1,
      assignedTeam: 'HR-Ops-Team-A',
      predictedOutcome: riskEval.predictedOutcome,
      riskProbability: riskEval.riskProbability,
      evidenceCitation: riskEval.evidenceCitation,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      history: [
        {
          step: 1,
          stepName: 'Manager Submission & Pre-Check',
          actor: employeeName || 'Line Manager',
          action: 'Submitted',
          timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
          notes: 'Pre-flight rule validation passed 100%.'
        }
      ]
    };

    onAddRequest(newReq);
    setSuccessBanner(`Successfully submitted P2P Request ${newRequestId} with 100% Pre-Flight Readiness!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header intro */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          {language === 'en' ? 'Guided Manager Submission & Pre-Flight Rule Checker' : 'تقديم مدير الخط الموجه وفحص قواعد ما قبل الرحلة'}
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          {language === 'en'
            ? 'Submit Position-to-Person (P2P) actions. The live Pre-Flight validator evaluates compliance instantly against Emirates governance rules before submission.'
            : 'تقديم إجراءات الوظيفة إلى الشخص. يقوم مدقق ما قبل الرحلة الحي بتقييم الامتثال فوراً.'}
        </p>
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

      {/* Demo Action Toolbar */}
      <div className="mb-6 p-4 bg-slate-900 text-white rounded-xl flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span className="text-sm font-semibold">
            {language === 'en' ? 'Quick Demo Evaluator Controls:' : 'ضوابط التقييم السريع التجريبي:'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleLoadBadExample}
            type="button"
            className="px-3 py-1.5 bg-red-700/80 hover:bg-red-700 text-white text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Load Bad Submission Example</span>
          </button>
          <button
            onClick={handleAutoFix}
            type="button"
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-slate-950 font-semibold text-xs rounded-lg transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Auto-Fix Errors</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form Column (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  {language === 'en' ? 'P2P Request Type' : 'نوع طلب P2P'}
                </label>
                <select
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value as RequestType)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                >
                  <option value="Move Employee">Move Employee (Transfer / Promotion)</option>
                  <option value="Create Position">Create Position (New Org Headcount)</option>
                  <option value="End-of-Service Action">End-of-Service Action (EOS / Retirement)</option>
                  <option value="Delete Position">Delete Position (Retire Position)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  {language === 'en' ? 'Department' : 'القسم'}
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as DepartmentType)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                >
                  <option value="Flight Operations">Flight Operations</option>
                  <option value="Engineering & Maintenance">Engineering & Maintenance</option>
                  <option value="Cabin Crew">Cabin Crew</option>
                  <option value="Commercial & Cargo">Commercial & Cargo</option>
                  <option value="Corporate IT & Digital">Corporate IT & Digital</option>
                  <option value="Ground Services">Ground Services</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Target Position ID
                </label>
                <input
                  type="text"
                  value={targetPositionId}
                  onChange={(e) => setTargetPositionId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 font-mono"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Position Title
                </label>
                <input
                  type="text"
                  value={positionTitle}
                  onChange={(e) => setPositionTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Target Grade
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 font-mono"
                >
                  {['G4', 'G5', 'G6', 'G7', 'G8', 'G9', 'G10', 'G11', 'G12'].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Incumbent Status
                </label>
                <select
                  value={incumbentStatus}
                  onChange={(e) => setIncumbentStatus(e.target.value as IncumbentStatusType)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900"
                >
                  <option value="Vacant">Vacant</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Frozen">Frozen</option>
                  <option value="Pending Transfer">Pending Transfer</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Effective Date
                </label>
                <input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900"
                  required
                />
              </div>
            </div>

            {requestType === 'Move Employee' && (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-800">Employee Details (Move Transfer)</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Employee ID</label>
                    <input
                      type="text"
                      value={employeeId}
                      onChange={(e) => setEmployeeId(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Employee Name</label>
                    <input
                      type="text"
                      value={employeeName}
                      onChange={(e) => setEmployeeName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-600 mb-1">Current Grade</label>
                    <select
                      value={employeeGrade}
                      onChange={(e) => setEmployeeGrade(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-sm font-mono"
                    >
                      {['G4', 'G5', 'G6', 'G7', 'G8', 'G9', 'G10', 'G11', 'G12'].map(g => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Cost Center / Budget Code
                </label>
                <input
                  type="text"
                  value={costCenter}
                  onChange={(e) => setCostCenter(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 font-mono"
                  placeholder="e.g. CC-DXB-991"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                  Finance Pre-Approval Ref (Optional)
                </label>
                <input
                  type="text"
                  value={financePreApprovalRef}
                  onChange={(e) => setFinancePreApprovalRef(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 font-mono"
                  placeholder="e.g. FIN-2026-8891"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
                Business Justification Notes
              </label>
              <textarea
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
                rows={3}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700"
                placeholder="Provide detailed business case..."
                required
              />
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
              <button
                type="submit"
                disabled={!isReady}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-md ${
                  isReady
                    ? 'bg-red-700 hover:bg-red-800 text-white cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Submit Pre-Validated P2P Request</span>
              </button>
            </div>

          </form>
        </div>

        {/* Right Column: Live Pre-Flight Check Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-red-700" />
              <h2 className="text-base font-bold text-slate-900">
                {language === 'en' ? 'Live Pre-Flight Check Panel' : 'لوحة فحص ما قبل الرحلة'}
              </h2>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
              readinessScore === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
            }`}>
              {readinessScore}% Readiness
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <div className="text-xs text-slate-500">
              {language === 'en'
                ? 'Evaluating 5 governance rules in real-time prior to HCM submission:'
                : 'تقييم 5 قواعد حوكمة في الوقت الفعلي:'}
            </div>

            {/* Validation Rules Status List */}
            <div className="space-y-3">
              {VALIDATION_RULES.map((rule) => {
                let isViolated = false;
                if (rule.code === 'VR-01' && (!costCenter || !justification)) isViolated = true;
                if (rule.code === 'VR-02' && requestType === 'Move Employee') {
                  const empNum = parseInt(employeeGrade.replace('G', '')) || 5;
                  const posNum = parseInt(grade.replace('G', '')) || 6;
                  if (Math.abs(posNum - empNum) > 1 && !financePreApprovalRef) isViolated = true;
                }
                if (rule.code === 'VR-03' && requestType === 'Move Employee' && incumbentStatus === 'Occupied') isViolated = true;
                if (rule.code === 'VR-05' && effectiveDate < new Date().toISOString().split('T')[0]) isViolated = true;

                return (
                  <div key={rule.code} className={`p-3.5 rounded-xl border transition-all ${
                    isViolated ? 'bg-red-50/70 border-red-200 text-red-900' : 'bg-emerald-50/50 border-emerald-200 text-slate-800'
                  }`}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isViolated ? (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs font-bold font-mono">{rule.code}: {rule.title}</span>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        isViolated ? 'bg-red-200 text-red-900' : 'bg-emerald-200 text-emerald-900'
                      }`}>
                        {isViolated ? 'Failed' : 'Passed'}
                      </span>
                    </div>
                    <p className="text-xs mt-1.5 opacity-80 leading-relaxed">{rule.description}</p>
                  </div>
                );
              })}
            </div>

            {validationFailures.length > 0 ? (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Action Required:</span> Please resolve the highlighted validation rule failures or click <span className="font-semibold underline">Auto-Fix Errors</span> above.
                </div>
              </div>
            ) : (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 text-xs flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold">Ready for Takeoff!</span> All pre-flight rules successfully verified. You may now submit your P2P request.
                </div>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
