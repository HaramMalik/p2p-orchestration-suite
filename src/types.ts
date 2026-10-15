export type RoleType = 'line_manager' | 'hr_ops' | 'process_owner';
export type TabType = 'submission' | 'tracker' | 'ops_workbench' | 'process_mining' | 'recommendations';
export type LanguageType = 'en' | 'ar';

export type RequestType = 'Create Position' | 'Move Employee' | 'End-of-Service Action' | 'Delete Position';
export type DepartmentType = 'Flight Operations' | 'Engineering & Maintenance' | 'Cabin Crew' | 'Commercial & Cargo' | 'Corporate IT & Digital' | 'Ground Services';
export type IncumbentStatusType = 'Vacant' | 'Occupied' | 'Frozen' | 'Pending Transfer';
export type RequestStatusType = 'In-Flight' | 'Approved' | 'Returned' | 'Rejected';
export type PredictedOutcomeType = 'On-Time (Low Risk)' | 'Likely Delayed' | 'Likely Returned';

export interface OrgPosition {
  id: string;
  title: string;
  grade: string; // e.g. G4 to G12
  department: DepartmentType;
  costCenter: string;
  occupancy: IncumbentStatusType;
  managerId: string;
}

export interface P2PRequest {
  id: string;
  type: RequestType;
  department: DepartmentType;
  targetPositionId: string;
  positionTitle: string;
  grade: string;
  managerPositionId: string;
  costCenter: string;
  effectiveDate: string;
  incumbentStatus: IncumbentStatusType;
  employeeId?: string;
  employeeName?: string;
  employeeGrade?: string;
  financePreApprovalRef?: string;
  justification: string;
  currentStep: number; // 1 to 6
  status: RequestStatusType;
  elapsedHours: number;
  assignedTeam: string;
  predictedOutcome: PredictedOutcomeType;
  riskProbability: number; // 0 to 99
  evidenceCitation: string;
  submittedAt: string;
  history: {
    step: number;
    stepName: string;
    actor: string;
    action: string;
    timestamp: string;
    notes?: string;
  }[];
}

export interface ProcessStep {
  stepNumber: number;
  nameEn: string;
  nameAr: string;
  targetSlaHours: number;
  team: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface EventLogRow {
  eventId: string;
  requestId: string;
  requestType: RequestType;
  department: DepartmentType;
  stepNumber: number;
  stepName: string;
  team: string;
  actor: string;
  action: 'Submitted' | 'Validated' | 'Approved' | 'Returned' | 'Committed' | 'Escalated';
  dwellHours: number;
  targetSlaHours: number;
  isReturned: boolean;
  returnReason?: string;
  timestamp: string;
}

export interface ValidationRule {
  code: string;
  title: string;
  description: string;
  severity: 'error' | 'warning';
}

export interface CostRecommendation {
  id: string;
  title: string;
  problem: string;
  evidence: string;
  intervention: string;
  monthlyVolume: number;
  hoursSavedPerRequest: number;
  reworkReductionPct: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageType;
}
