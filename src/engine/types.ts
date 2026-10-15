// Core Types for Emirates OneTruth Reconciliation & Anomaly Engine

export type DepartmentCode = 
  | 'Flight Operations' 
  | 'Engineering' 
  | 'Cabin Crew' 
  | 'Commercial' 
  | 'IT & Digital' 
  | 'Ground Services';

export type LocationCode = 'DXB-HQ' | 'DXB-T3' | 'DWC' | 'LHR' | 'SIN';

export type GradeCode = 
  | 'EK-G1' | 'EK-G2' | 'EK-G3' | 'EK-G4' 
  | 'EK-G5' | 'EK-G6' | 'EK-G7' | 'EK-G8' 
  | 'EK-G9' | 'EK-G10' | 'EK-G11' | 'EK-G12';

export interface CoreHRRecord {
  emp_id: string;
  full_name: string;
  dob: string;
  nationality: string;
  department: string;
  job_code: string;
  grade: string;
  location: string;
  hire_date: string;
  status: 'Active' | 'On Leave' | 'Terminated' | 'Resigned' | string;
  termination_date?: string;
  manager_id?: string;
  last_updated: string;
}

export interface PayrollRecord {
  payroll_id: string;
  emp_ref: string;
  employee_name: string;
  dob: string;
  grade: string;
  cost_center: string;
  basic_salary_aed: number | string;
  bank_iban: string;
  pay_status: 'Active' | 'Suspended' | 'Terminated' | string;
  effective_date: string;
}

export interface LearningRecord {
  learner_id: string;
  name: string;
  email: string;
  job_code: string;
  department: string;
  mandatory_safety_cert: 'Valid' | 'Expired' | 'Pending' | string;
  cert_expiry_date: string;
  location: string;
}

export interface AccessDirectoryRecord {
  ad_guid: string;
  username: string;
  display_name: string;
  email: string;
  department: string;
  account_status: 'Active' | 'Disabled' | 'Locked' | string;
  badge_access_zone: 'DXB-T3-Airside' | 'DXB-HQ-Landside' | 'DWC-Hangar' | 'Corporate' | string;
  last_login_date: string;
  linked_emp_id?: string;
}

export interface SalaryBand {
  min: number;
  max: number;
}

export interface DataDictionary {
  validJobCodes: { code: string; title: string; defaultGrade: GradeCode; department: DepartmentCode }[];
  validGrades: GradeCode[];
  validDepartments: DepartmentCode[];
  validLocations: LocationCode[];
  salaryBands: Record<GradeCode, SalaryBand>;
}

export interface SystemDependency {
  sourceSystem: 'core_hr' | 'payroll' | 'learning' | 'access_directory';
  sourceField: string;
  targetSystem: string;
  targetField: string;
  affectedReport: string;
  reportImpactDescription: string;
  criticality: 'CRITICAL' | 'HIGH' | 'MEDIUM';
}

export type IssueCategory = 
  | 'GHOST_RECORD_SECURITY_RISK'
  | 'DUPLICATE_IDENTITY'
  | 'CROSS_SYSTEM_CONFLICT'
  | 'INVALID_DICTIONARY_CODE'
  | 'MISSING_CRITICAL_FIELD';

export type PriorityRank = 'P1-Critical' | 'P2-High' | 'P3-Medium' | 'P4-Low';

export type ApprovalStatus = 'Pending Review' | 'Approved' | 'Overridden' | 'Rejected';

export interface MatchedSourceRef {
  system: 'core_hr' | 'payroll' | 'learning' | 'access_directory';
  recordId: string;
  recordData: Record<string, any>;
  matchConfidence: number; // 0 - 100
  matchSignals: string[];
}

export interface GoldenEntity {
  unified_entity_id: string;
  primary_name: string;
  dob: string;
  department: string;
  job_code: string;
  grade: string;
  status: string;
  location: string;
  basic_salary_aed?: number;
  mandatory_safety_cert?: string;
  badge_access_zone?: string;
  account_status?: string;
  matchedSources: MatchedSourceRef[];
  confidence_score: number;
  isStagedFixed?: boolean;
}

export interface DetectedIssue {
  issue_id: string;
  unified_entity_id: string;
  matched_source_ids: string; // e.g. "core_hr:EK-1004, access:AD-342"
  issue_category: IssueCategory;
  affected_systems: string[]; // ["core_hr", "access_directory"]
  field_name: string;
  conflicting_values: Record<string, any>; // { core_hr: "Terminated", access_directory: "Active" }
  suggested_fix_value: string;
  applied_fix_value?: string;
  confidence_score: number;
  priority_rank: PriorityRank;
  business_impact_score: number; // 0 - 100
  plain_language_explanation: string;
  downstream_systems_and_reports_affected: string[];
  human_approval_status: ApprovalStatus;
  reviewed_by?: string;
  reviewed_at?: string;
}

export interface AuditRecord {
  audit_id: string;
  issue_id: string;
  unified_entity_id: string;
  action: 'APPROVED' | 'OVERRIDDEN' | 'REJECTED';
  field_name: string;
  previous_value: string;
  new_value: string;
  actor_name: string;
  actor_role: 'HR Data Steward' | 'HR Systems Owner' | 'HR Analytics Lead';
  timestamp: string;
  evidence_snapshot: string;
}

export interface ReportTrustScore {
  reportName: string;
  governingCategory: string;
  totalRecordsEvaluated: number;
  anomalousRecords: number;
  trustScorePreFix: number; // 0 - 100
  trustScorePostFix: number; // 0 - 100
  keyRisk: string;
}
