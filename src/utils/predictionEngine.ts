import { P2PRequest, PredictedOutcomeType } from '../types';
import { PROCESS_STEPS } from '../data/mockData';

export function evaluateRequestRisk(req: Partial<P2PRequest>): {
  predictedOutcome: PredictedOutcomeType;
  riskProbability: number;
  evidenceCitation: string;
} {
  let riskScore = 15;
  let reasons: string[] = [];

  // Check grade movement for Move Employee
  if (req.type === 'Move Employee' && req.employeeGrade && req.grade) {
    const empG = parseInt(req.employeeGrade.replace('G', '')) || 5;
    const posG = parseInt(req.grade.replace('G', '')) || 6;
    const gradeDelta = posG - empG;
    if (Math.abs(gradeDelta) > 1 && !req.financePreApprovalRef) {
      riskScore += 45;
      reasons.push(`[Rule VR-02 Grade Mismatch: Emp ${req.employeeGrade} -> Pos ${req.grade} delta +${gradeDelta}]`);
    } else {
      reasons.push(`[Rule VR-02 Grade Alignment OK]`);
    }
  }

  // Check occupancy
  if (req.incumbentStatus === 'Occupied' && req.type === 'Move Employee') {
    riskScore += 35;
    reasons.push(`[Rule VR-03 Target Position is Occupied without linked outbound EOS]`);
  } else {
    reasons.push(`[Rule VR-03 Occupancy status OK]`);
  }

  // Check elapsed time vs SLA for current step
  const stepInfo = PROCESS_STEPS.find(s => s.stepNumber === (req.currentStep || 1));
  const targetSla = stepInfo ? stepInfo.targetSlaHours : 24;
  const elapsed = req.elapsedHours || 0;

  if (elapsed > targetSla * 1.25) {
    riskScore += 30;
    reasons.push(`[Step ${req.currentStep || 1} elapsed ${elapsed}h vs ${targetSla}h SLA threshold]`);
  } else {
    reasons.push(`[Step ${req.currentStep || 1} SLA pacing on target]`);
  }

  // Cap risk score between 5 and 98
  const finalRisk = Math.min(98, Math.max(5, riskScore));

  let outcome: PredictedOutcomeType = 'On-Time (Low Risk)';
  if (finalRisk >= 75 || reasons.some(r => r.includes('VR-02') || r.includes('VR-03'))) {
    outcome = finalRisk >= 85 ? 'Likely Returned' : 'Likely Delayed';
  } else if (finalRisk >= 45) {
    outcome = 'Likely Delayed';
  }

  return {
    predictedOutcome: outcome,
    riskProbability: finalRisk,
    evidenceCitation: `Evidence: ${reasons.join(' + ')}`
  };
}
