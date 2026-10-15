import { SystemDependency } from './types';

export const EMIRATES_SYSTEM_DEPENDENCIES: SystemDependency[] = [
  {
    sourceSystem: 'core_hr',
    sourceField: 'status',
    targetSystem: 'access_directory',
    targetField: 'account_status',
    affectedReport: 'Airport Airside Security & Badge Revocation Audit',
    reportImpactDescription: 'Terminated employees with active directory or airside badge violate Dubai Airports Security Directive GCAA-AVSEC-14.',
    criticality: 'CRITICAL'
  },
  {
    sourceSystem: 'core_hr',
    sourceField: 'status',
    targetSystem: 'payroll',
    targetField: 'pay_status',
    affectedReport: 'UAE Wages Protection System (WPS) Ministry Compliance Run',
    reportImpactDescription: 'Paying terminated personnel or misreporting leavers risks Ministry of Human Resources and Emiratisation (MoHRE) regulatory penalties.',
    criticality: 'CRITICAL'
  },
  {
    sourceSystem: 'core_hr',
    sourceField: 'grade',
    targetSystem: 'payroll',
    targetField: 'grade',
    affectedReport: 'Group Monthly Payroll Ledger & Financial Accrual',
    reportImpactDescription: 'Grade mismatch causes incorrect basic salary band calculation, leading to unbudgeted overpayments or union grievances.',
    criticality: 'HIGH'
  },
  {
    sourceSystem: 'learning',
    sourceField: 'mandatory_safety_cert',
    targetSystem: 'crew_rostering_jeppesen',
    targetField: 'flight_eligibility_flag',
    affectedReport: 'GCAA Crew Flight Readiness & Audit Registry',
    reportImpactDescription: 'Rostering crew members with expired safety certs results in flight grounding and civil aviation safety sanctions.',
    criticality: 'CRITICAL'
  },
  {
    sourceSystem: 'core_hr',
    sourceField: 'nationality',
    targetSystem: 'government_relations_portal',
    targetField: 'national_id_tracker',
    affectedReport: 'UAE Emiratisation Quota & MoHRE Compliance Report',
    reportImpactDescription: 'Inaccurate nationality tracking skews statutory Emiratisation ratios, exposing Emirates to MoHRE financial levies.',
    criticality: 'HIGH'
  },
  {
    sourceSystem: 'core_hr',
    sourceField: 'department',
    targetSystem: 'finance_oracle_erp',
    targetField: 'cost_center_allocation',
    affectedReport: 'Executive Committee Headcount & Workforce Cost Model',
    reportImpactDescription: 'Mismatched departmental codes corrupt division operating expenditure (OpEx) attribution.',
    criticality: 'MEDIUM'
  },
  {
    sourceSystem: 'payroll',
    sourceField: 'bank_iban',
    targetSystem: 'central_bank_uae_wps',
    targetField: 'beneficiary_iban',
    affectedReport: 'Central Bank of the UAE Salary Transfer File (SIF)',
    reportImpactDescription: 'Missing or malformed IBAN causes batch payment rejection at the clearing house for all linked payroll files.',
    criticality: 'HIGH'
  }
];

export function getBlastRadiusForField(sourceSystem: string, fieldName: string): {
  downstreamSystems: string[];
  affectedReports: string[];
  criticality: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  impactDescription: string;
} {
  const matches = EMIRATES_SYSTEM_DEPENDENCIES.filter(
    dep => dep.sourceSystem === sourceSystem && dep.sourceField === fieldName
  );

  if (matches.length === 0) {
    return {
      downstreamSystems: ['analytics_warehouse'],
      affectedReports: ['General HR Executive Dashboard'],
      criticality: 'MEDIUM',
      impactDescription: 'General reporting discrepancy across secondary operational dashboards.'
    };
  }

  const downstreamSystems = Array.from(new Set(matches.map(m => m.targetSystem)));
  const affectedReports = Array.from(new Set(matches.map(m => m.affectedReport)));
  const hasCritical = matches.some(m => m.criticality === 'CRITICAL');
  const hasHigh = matches.some(m => m.criticality === 'HIGH');
  const criticality = hasCritical ? 'CRITICAL' : hasHigh ? 'HIGH' : 'MEDIUM';
  const impactDescription = matches.map(m => m.reportImpactDescription).join(' ');

  return {
    downstreamSystems,
    affectedReports,
    criticality,
    impactDescription
  };
}
