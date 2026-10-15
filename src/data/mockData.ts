import { OrgPosition, P2PRequest, ProcessStep, ValidationRule, CostRecommendation, EventLogRow } from '../types';

export const INITIAL_POSITIONS: OrgPosition[] = [
  { id: 'POS-7701', title: 'Senior Captain A380', grade: 'G10', department: 'Flight Operations', costCenter: 'CC-DXB-991', occupancy: 'Occupied', managerId: 'POS-7000' },
  { id: 'POS-7702', title: 'First Officer Boeing 777', grade: 'G8', department: 'Flight Operations', costCenter: 'CC-DXB-991', occupancy: 'Vacant', managerId: 'POS-7701' },
  { id: 'POS-8109', title: 'Lead Avionics Engineer', grade: 'G9', department: 'Engineering & Maintenance', costCenter: 'CC-EK-402', occupancy: 'Occupied', managerId: 'POS-8000' },
  { id: 'POS-8110', title: 'Senior Aircraft Inspector', grade: 'G8', department: 'Engineering & Maintenance', costCenter: 'CC-EK-402', occupancy: 'Vacant', managerId: 'POS-8109' },
  { id: 'POS-6504', title: 'Purser / Cabin Senior', grade: 'G6', department: 'Cabin Crew', costCenter: 'CC-CC-104', occupancy: 'Occupied', managerId: 'POS-6000' },
  { id: 'POS-6505', title: 'Flight Steward / Hostess', grade: 'G5', department: 'Cabin Crew', costCenter: 'CC-CC-104', occupancy: 'Frozen', managerId: 'POS-6504' },
  { id: 'POS-9301', title: 'Cargo Operations Controller', grade: 'G7', department: 'Commercial & Cargo', costCenter: 'CC-CARGO-55', occupancy: 'Occupied', managerId: 'POS-9000' },
  { id: 'POS-4402', title: 'Cloud Platform Architect', grade: 'G10', department: 'Corporate IT & Digital', costCenter: 'CC-IT-770', occupancy: 'Vacant', managerId: 'POS-4000' },
  { id: 'POS-5501', title: 'Ground Services Duty Manager', grade: 'G8', department: 'Ground Services', costCenter: 'CC-GS-330', occupancy: 'Occupied', managerId: 'POS-5000' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: 1,
    nameEn: 'Manager Submission & Pre-Check',
    nameAr: 'تقديم المدير والفحص المسبق',
    targetSlaHours: 2,
    team: 'Line Manager & Portal Validator',
    descriptionEn: 'Automated rules validation and initial submission check by Line Manager.',
    descriptionAr: 'التحقق الآلي من القواعد والفحص الأولي للتقديم من قبل مدير الخط.'
  },
  {
    stepNumber: 2,
    nameEn: 'HR Ops Initial Validation',
    nameAr: 'التحقق الأولي للموارد البشرية',
    targetSlaHours: 16,
    team: 'HR-Ops-Team-A',
    descriptionEn: 'Review of employee records, contract terms, and prerequisite clearances.',
    descriptionAr: 'مراجعة سجلات الموظفين وشروط العقد وتصاريح المتطلبات الأساسية.'
  },
  {
    stepNumber: 3,
    nameEn: 'Org Design & Grade Governance',
    nameAr: 'تصميم الهيكل التنظيمي وحوكمة الدرجات',
    targetSlaHours: 24,
    team: 'Org-Design-Core',
    descriptionEn: 'Verification of position hierarchy, span of control, and grade alignment.',
    descriptionAr: 'التحقق من التسلسل الهرمي للوظائف ونطاق الإشراف ومواءمة الدرجات.'
  },
  {
    stepNumber: 4,
    nameEn: 'Finance & Budget Control Approval',
    nameAr: 'موافقة الشؤون المالية ومراقبة الميزانية',
    targetSlaHours: 36,
    team: 'Finance-Desk-1',
    descriptionEn: 'Cost center budget verification, headcount allocation, and salary band check.',
    descriptionAr: 'التحقق من ميزانية مركز التكلفة، وتخصيص عدد الوظائف، وفحص شريحة الرواتب.'
  },
  {
    stepNumber: 5,
    nameEn: 'Department VP / Head Sign-Off',
    nameAr: 'اعتماد نائب الرئيس / رئيس القسم',
    targetSlaHours: 24,
    team: 'Executive VP Sign-Off Desk',
    descriptionEn: 'Strategic executive authorization for high-grade or cross-departmental moves.',
    descriptionAr: 'التفويض التنفيذي الاستراتيجي للوظائف العليا أو النقل بين الأقسام.'
  },
  {
    stepNumber: 6,
    nameEn: 'Core HCM System Execution (P2P Commit)',
    nameAr: 'تنفيذ نظام إدارة رأس المال البشر الأساسي',
    targetSlaHours: 8,
    team: 'HCM-Integration-Gateway',
    descriptionEn: 'Automated synchronization and transaction commit to Oracle Fusion HCM.',
    descriptionAr: 'المزامنة الآلية وتنفيذ المعاملة في نظام أوراكل.'
  }
];

export const VALIDATION_RULES: ValidationRule[] = [
  {
    code: 'VR-01',
    title: 'Completeness Check',
    description: 'All mandatory fields for the selected request type must be present (e.g. Finance Budget Code for Create Position).',
    severity: 'error'
  },
  {
    code: 'VR-02',
    title: 'Grade Alignment Rule',
    description: 'For Move Employee, Employee Current Grade must be within +/- 1 grade band of Target Position Grade unless waiver attached.',
    severity: 'error'
  },
  {
    code: 'VR-03',
    title: 'Position Occupancy & Dependency',
    description: 'Cannot Move Employee into a position that is currently Occupied or Frozen unless outbound transfer/EOS request ID is linked.',
    severity: 'error'
  },
  {
    code: 'VR-04',
    title: 'Reporting Hierarchy Integrity',
    description: 'Reporting Manager Position Grade must be strictly higher than Target Position Grade, and belong to an active parent node.',
    severity: 'warning'
  },
  {
    code: 'VR-05',
    title: 'Effective Date & Lead Time',
    description: 'Effective Date cannot be in the past and requires minimum 14 days lead time for Create Position or cross-department moves.',
    severity: 'warning'
  }
];

export const INITIAL_REQUESTS: P2PRequest[] = [
  {
    id: 'REQ-1042',
    type: 'Move Employee',
    department: 'Flight Operations',
    targetPositionId: 'POS-7702',
    positionTitle: 'First Officer Boeing 777',
    grade: 'G8',
    managerPositionId: 'POS-7701',
    costCenter: 'CC-DXB-991',
    effectiveDate: '2026-11-01',
    incumbentStatus: 'Vacant',
    employeeId: 'EK-90214',
    employeeName: 'Capt. Tariq Al-Maktoum',
    employeeGrade: 'G7',
    financePreApprovalRef: 'FIN-2026-8891',
    justification: 'Lateral career progression and transition from narrow-body fleet to wide-body B777 operations.',
    currentStep: 3,
    status: 'In-Flight',
    elapsedHours: 19.5,
    assignedTeam: 'Org-Design-Core',
    predictedOutcome: 'On-Time (Low Risk)',
    riskProbability: 14,
    evidenceCitation: 'Evidence: [Rule VR-02 Passed: Emp G7 -> Pos G8 delta +1] + [Org Design queue normal dwell 19.5h vs 24h SLA]',
    submittedAt: '2026-10-12 08:30',
    history: [
      { step: 1, stepName: 'Manager Submission & Pre-Check', actor: 'Capt. Rashed Al-Suwaidi', action: 'Submitted', timestamp: '2026-10-12 08:30', notes: 'All validation checks passed successfully.' },
      { step: 2, stepName: 'HR Ops Initial Validation', actor: 'Fatima Al-Zahra (HR Ops A)', action: 'Validated', timestamp: '2026-10-12 14:15', notes: 'Verified employee licensing and passport validity.' },
      { step: 3, stepName: 'Org Design & Grade Governance', actor: 'Pending Assignee', action: 'In-Flight', timestamp: '2026-10-13 09:00', notes: 'Currently under review for span of control.' }
    ]
  },
  {
    id: 'REQ-1089',
    type: 'Create Position',
    department: 'Corporate IT & Digital',
    targetPositionId: 'POS-4402',
    positionTitle: 'Cloud Platform Architect',
    grade: 'G10',
    managerPositionId: 'POS-4000',
    costCenter: 'CC-IT-770',
    effectiveDate: '2026-11-15',
    incumbentStatus: 'Vacant',
    financePreApprovalRef: 'FIN-2026-9012',
    justification: 'Expansion of Emirates Digital Aviation Cloud initiative for real-time passenger telemetry processing.',
    currentStep: 4,
    status: 'In-Flight',
    elapsedHours: 44.2,
    assignedTeam: 'Finance-Desk-1',
    predictedOutcome: 'Likely Delayed',
    riskProbability: 78,
    evidenceCitation: 'Evidence: [Step 4 Finance Approval elapsed 44.2h vs 36h SLA] + [Team Finance-Desk-1 averages 51.4h P90 on Create Position]',
    submittedAt: '2026-10-10 11:00',
    history: [
      { step: 1, stepName: 'Manager Submission & Pre-Check', actor: 'Aiden Vance (Head of IT)', action: 'Submitted', timestamp: '2026-10-10 11:00' },
      { step: 2, stepName: 'HR Ops Initial Validation', actor: 'Salma Al-Ketbi', action: 'Validated', timestamp: '2026-10-10 16:45' },
      { step: 3, stepName: 'Org Design & Grade Governance', actor: 'Mansoor Al-Nuaimi', action: 'Approved', timestamp: '2026-10-11 15:20' },
      { step: 4, stepName: 'Finance & Budget Control Approval', actor: 'Pending Finance Controller', action: 'In-Flight', timestamp: '2026-10-11 15:20', notes: 'Awaiting Q4 budget re-allocation approval.' }
    ]
  },
  {
    id: 'REQ-1095',
    type: 'Move Employee',
    department: 'Engineering & Maintenance',
    targetPositionId: 'POS-8110',
    positionTitle: 'Senior Aircraft Inspector',
    grade: 'G8',
    managerPositionId: 'POS-8109',
    costCenter: 'CC-EK-402',
    effectiveDate: '2026-10-25',
    incumbentStatus: 'Occupied',
    employeeId: 'EK-44102',
    employeeName: 'Johnathan Smith',
    employeeGrade: 'G5',
    justification: 'Promotion and reassignment to heavy maintenance inspection team at DXB Engineering Centre.',
    currentStep: 2,
    status: 'Returned',
    elapsedHours: 28.0,
    assignedTeam: 'HR-Ops-Team-A',
    predictedOutcome: 'Likely Returned',
    riskProbability: 95,
    evidenceCitation: 'Evidence: [Rule VR-02 Grade Mismatch: Emp G5 -> Pos G8 (+3 grades > 1 band)] + [Rule VR-03 Target Position Occupied without linked EOS ID]',
    submittedAt: '2026-10-11 09:15',
    history: [
      { step: 1, stepName: 'Manager Submission & Pre-Check', actor: 'David Miller', action: 'Submitted', timestamp: '2026-10-11 09:15' },
      { step: 2, stepName: 'HR Ops Initial Validation', actor: 'Aisha Al-Mansoori', action: 'Returned', timestamp: '2026-10-12 10:00', notes: 'Returned to manager: Grade jump exceeds G+1 policy and target position is currently occupied by incumbent.' }
    ]
  },
  {
    id: 'REQ-1102',
    type: 'End-of-Service Action',
    department: 'Cabin Crew',
    targetPositionId: 'POS-6504',
    positionTitle: 'Purser / Cabin Senior',
    grade: 'G6',
    managerPositionId: 'POS-6000',
    costCenter: 'CC-CC-104',
    effectiveDate: '2026-10-31',
    incumbentStatus: 'Occupied',
    employeeId: 'EK-11290',
    employeeName: 'Elena Rostova',
    employeeGrade: 'G6',
    justification: 'Standard retirement and contract completion after 15 distinguished years of service with Emirates.',
    currentStep: 5,
    status: 'In-Flight',
    elapsedHours: 12.0,
    assignedTeam: 'Executive VP Sign-Off Desk',
    predictedOutcome: 'On-Time (Low Risk)',
    riskProbability: 8,
    evidenceCitation: 'Evidence: [All prerequisite clearance milestones verified] + [Standard EOS SLA on track]',
    submittedAt: '2026-10-13 14:00',
    history: [
      { step: 1, stepName: 'Manager Submission & Pre-Check', actor: 'Nasser Al-Hashmi', action: 'Submitted', timestamp: '2026-10-13 14:00' },
      { step: 2, stepName: 'HR Ops Initial Validation', actor: 'Maryam Al-Suwaidi', action: 'Validated', timestamp: '2026-10-13 16:30' },
      { step: 3, stepName: 'Org Design & Grade Governance', actor: 'Rashid Al-Falasi', action: 'Approved', timestamp: '2026-10-14 09:10' },
      { step: 4, stepName: 'Finance & Budget Control Approval', actor: 'Saeed Al-Mheiri', action: 'Approved', timestamp: '2026-10-14 11:45' },
      { step: 5, stepName: 'Department VP / Head Sign-Off', actor: 'Pending VP Cabin Crew', action: 'In-Flight', timestamp: '2026-10-14 11:45' }
    ]
  }
];

export const COST_RECOMMENDATIONS: CostRecommendation[] = [
  {
    id: 'REC-01',
    title: 'Automated Position Grade Band Validation (VR-02)',
    problem: '42% of Move Employee requests are returned in Step 2 due to grade jump discrepancies (>1 band) without pre-attached executive waivers.',
    evidence: 'Event log shows 1,240 loop-backs in Q3 resulting in 3,720 wasted HR reviewer hours.',
    intervention: 'Implement real-time pre-flight verification in Tab 1 that blocks submissions exceeding grade bounds unless a valid waiver token is provided.',
    monthlyVolume: 850,
    hoursSavedPerRequest: 3.0,
    reworkReductionPct: 85
  },
  {
    id: 'REC-02',
    title: 'Finance Budget Code Automated Oracle Fusion Lookup',
    problem: 'Create Position requests stall in Step 4 (Finance Approval) for an average of 51.4 hours due to manual cost center verification.',
    evidence: 'Composed SLA chart reveals Finance-Desk-1 is the primary system bottleneck with P90 dwell time at 68 hours.',
    intervention: 'Direct API lookup against Oracle Fusion Financials to auto-validate cost center liquidity upon form submission.',
    monthlyVolume: 420,
    hoursSavedPerRequest: 4.5,
    reworkReductionPct: 70
  },
  {
    id: 'REC-03',
    title: 'Smart Position Occupancy & EOS Dependency Linking',
    problem: 'Internal transfers frequently target occupied positions, causing immediate rejection during Org Design governance.',
    evidence: 'Rule VR-03 triggers 31% of all negative outcomes in Engineering and Flight Operations.',
    intervention: 'Auto-suggest outbound End-of-Service or transfer requests when a manager attempts to select an Occupied position.',
    monthlyVolume: 600,
    hoursSavedPerRequest: 2.5,
    reworkReductionPct: 90
  },
  {
    id: 'REC-04',
    title: 'Parallel Multi-Department Sign-Off Routing',
    problem: 'Sequential approval routing between Org Design (Step 3) and Finance (Step 4) introduces unnecessary queue latency.',
    evidence: 'Sequential wait times account for 45% of total in-flight cycle time.',
    intervention: 'Enable parallel notification and concurrent review for Step 3 and Step 4 once HR Ops validation succeeds.',
    monthlyVolume: 1200,
    hoursSavedPerRequest: 2.0,
    reworkReductionPct: 50
  },
  {
    id: 'REC-05',
    title: 'AI-Powered Predictive Risk Pre-Screening for HR Ops',
    problem: 'HR Specialists manually inspect all 5,000 requests without priority queue ranking, leading to delayed escalations on high-risk items.',
    evidence: 'High-risk delayed requests remain unidentified for an average of 36 hours after threshold breach.',
    intervention: 'Deploy FlightDeck ML risk scoring engine in Tab 3 to auto-triage and surface high-risk bottlenecks to senior HR leads.',
    monthlyVolume: 1500,
    hoursSavedPerRequest: 1.5,
    reworkReductionPct: 60
  }
];

export const INITIAL_EVENT_LOGS: EventLogRow[] = [
  { eventId: 'EVT-9001', requestId: 'REQ-1042', requestType: 'Move Employee', department: 'Flight Operations', stepNumber: 1, stepName: 'Manager Submission', team: 'Portal', actor: 'Manager', action: 'Submitted', dwellHours: 0.2, targetSlaHours: 2, isReturned: false, timestamp: '2026-10-12 08:30' },
  { eventId: 'EVT-9002', requestId: 'REQ-1042', requestType: 'Move Employee', department: 'Flight Operations', stepNumber: 2, stepName: 'HR Ops Validation', team: 'HR-Ops-Team-A', actor: 'Fatima', action: 'Validated', dwellHours: 5.8, targetSlaHours: 16, isReturned: false, timestamp: '2026-10-12 14:15' },
  { eventId: 'EVT-9003', requestId: 'REQ-1089', requestType: 'Create Position', department: 'Corporate IT & Digital', stepNumber: 1, stepName: 'Manager Submission', team: 'Portal', actor: 'Manager', action: 'Submitted', dwellHours: 0.1, targetSlaHours: 2, isReturned: false, timestamp: '2026-10-10 11:00' },
  { eventId: 'EVT-9004', requestId: 'REQ-1089', requestType: 'Create Position', department: 'Corporate IT & Digital', stepNumber: 2, stepName: 'HR Ops Validation', team: 'HR-Ops-Team-A', actor: 'Salma', action: 'Validated', dwellHours: 5.7, targetSlaHours: 16, isReturned: false, timestamp: '2026-10-10 16:45' },
  { eventId: 'EVT-9005', requestId: 'REQ-1089', requestType: 'Create Position', department: 'Corporate IT & Digital', stepNumber: 3, stepName: 'Org Design Governance', team: 'Org-Design-Core', actor: 'Mansoor', action: 'Approved', dwellHours: 22.5, targetSlaHours: 24, isReturned: false, timestamp: '2026-10-11 15:20' },
  { eventId: 'EVT-9006', requestId: 'REQ-1089', requestType: 'Create Position', department: 'Corporate IT & Digital', stepNumber: 4, stepName: 'Finance Approval', team: 'Finance-Desk-1', actor: 'Pending', action: 'Escalated', dwellHours: 44.2, targetSlaHours: 36, isReturned: false, timestamp: '2026-10-11 15:20' },
  { eventId: 'EVT-9007', requestId: 'REQ-1095', requestType: 'Move Employee', department: 'Engineering & Maintenance', stepNumber: 2, stepName: 'HR Ops Validation', team: 'HR-Ops-Team-A', actor: 'Aisha', action: 'Returned', dwellHours: 24.8, targetSlaHours: 16, isReturned: true, returnReason: 'Grade jump exceeds G+1 policy without waiver', timestamp: '2026-10-12 10:00' },
];

export const TEST_SET_REQUESTS: P2PRequest[] = [
  {
    id: 'TST-501',
    type: 'Move Employee',
    department: 'Commercial & Cargo',
    targetPositionId: 'POS-9301',
    positionTitle: 'Cargo Operations Controller',
    grade: 'G7',
    managerPositionId: 'POS-9000',
    costCenter: 'CC-CARGO-55',
    effectiveDate: '2026-11-01',
    incumbentStatus: 'Occupied',
    employeeId: 'EK-77210',
    employeeName: 'Zayed Al-Harbi',
    employeeGrade: 'G6',
    justification: 'Internal lateral transfer to cargo hub control centre.',
    currentStep: 2,
    status: 'In-Flight',
    elapsedHours: 18.0,
    assignedTeam: 'HR-Ops-Team-B',
    predictedOutcome: 'Likely Returned',
    riskProbability: 89,
    evidenceCitation: 'Evidence: [Rule VR-03 Target Position Occupied without linked outbound EOS] + [Historical return rate 84% for occupied target assignments]',
    submittedAt: '2026-10-13 10:00',
    history: [{ step: 1, stepName: 'Manager Submission', actor: 'Manager', action: 'Submitted', timestamp: '2026-10-13 10:00' }]
  },
  {
    id: 'TST-502',
    type: 'Create Position',
    department: 'Flight Operations',
    targetPositionId: 'POS-7705',
    positionTitle: 'Simulator Flight Instructor B777',
    grade: 'G11',
    managerPositionId: 'POS-7000',
    costCenter: 'CC-DXB-991',
    effectiveDate: '2026-12-01',
    incumbentStatus: 'Vacant',
    financePreApprovalRef: 'FIN-2026-9920',
    justification: 'Expanding pilot training capacity for new Boeing 777X fleet delivery.',
    currentStep: 4,
    status: 'In-Flight',
    elapsedHours: 32.5,
    assignedTeam: 'Finance-Desk-2',
    predictedOutcome: 'On-Time (Low Risk)',
    riskProbability: 22,
    evidenceCitation: 'Evidence: [Finance pre-approval reference valid] + [Dwell time 32.5h within 36h SLA]',
    submittedAt: '2026-10-12 09:00',
    history: [
      { step: 1, stepName: 'Manager Submission', actor: 'Manager', action: 'Submitted', timestamp: '2026-10-12 09:00' },
      { step: 2, stepName: 'HR Ops', actor: 'HR', action: 'Validated', timestamp: '2026-10-12 15:00' },
      { step: 3, stepName: 'Org Design', actor: 'Org Team', action: 'Approved', timestamp: '2026-10-13 11:00' }
    ]
  },
  {
    id: 'TST-503',
    type: 'End-of-Service Action',
    department: 'Ground Services',
    targetPositionId: 'POS-5501',
    positionTitle: 'Ground Services Duty Manager',
    grade: 'G8',
    managerPositionId: 'POS-5000',
    costCenter: 'CC-GS-330',
    effectiveDate: '2026-10-30',
    incumbentStatus: 'Occupied',
    employeeId: 'EK-33109',
    employeeName: 'Sarah Jenkins',
    employeeGrade: 'G8',
    justification: 'Resignation and relocation upon contract expiration.',
    currentStep: 5,
    status: 'In-Flight',
    elapsedHours: 20.0,
    assignedTeam: 'Executive VP Sign-Off Desk',
    predictedOutcome: 'On-Time (Low Risk)',
    riskProbability: 11,
    evidenceCitation: 'Evidence: [EOS clearances verified across all departments] + [SLA pacing on target]',
    submittedAt: '2026-10-12 16:00',
    history: [
      { step: 1, stepName: 'Manager Submission', actor: 'Manager', action: 'Submitted', timestamp: '2026-10-12 16:00' },
      { step: 2, stepName: 'HR Ops', actor: 'HR', action: 'Validated', timestamp: '2026-10-13 09:00' },
      { step: 3, stepName: 'Org Design', actor: 'Org', action: 'Approved', timestamp: '2026-10-13 14:00' },
      { step: 4, stepName: 'Finance', actor: 'Fin', action: 'Approved', timestamp: '2026-10-14 08:00' }
    ]
  }
];
