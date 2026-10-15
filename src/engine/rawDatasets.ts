import { CoreHRRecord, PayrollRecord, LearningRecord, AccessDirectoryRecord } from './types';
import { EMIRATES_DATA_DICTIONARY } from './dataDictionary';

// Deterministic Pseudo-Random Generator (LCG) so seed output is completely reproducible
function createSeededRandom(seed = 19851025) {
  let s = seed;
  return function () {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const FIRST_NAMES = [
  'Mohammed', 'Muhammad', 'Fatima', 'Fatma', 'Rashid', 'Rashed', 'Ahmad', 'Ahmed',
  'Maryam', 'Mariam', 'Tariq', 'Tareq', 'Saeed', 'Salma', 'Zayed', 'Aisha',
  'Mansoor', 'Mansour', 'Humaid', 'Reem', 'Sultan', 'Nouf', 'David', 'Sarah',
  'John', 'Elena', 'Michael', 'Priya', 'Rajesh', 'Ananya', 'Li', 'Wei',
  'Carlos', 'Ana', 'Jean', 'Sophie', 'Kenji', 'Yuki', 'Lucas', 'Emma'
];

const LAST_NAMES = [
  'Al-Hashemi', 'Al Hashemi', 'Al-Maktoum', 'Al-Suwaidi', 'Al Suwaidi', 'Al-Nuaimi',
  'Al-Mansoori', 'Al-Ketbi', 'Al-Falasi', 'Al-Zaabi', 'Al-Shamsi', 'Al-Harbi',
  'Smith', 'Johnson', 'Williams', 'Brown', 'Rostova', 'Ivanov', 'Sharma',
  'Patel', 'Kapoor', 'Zhang', 'Wang', 'Chen', 'Silva', 'Santos', 'Dubois',
  'Moreau', 'Tanaka', 'Sato', 'Muller', 'Schmidt', 'Taylor', 'Davies'
];

const NATIONALITIES = [
  'United Arab Emirates', 'United Kingdom', 'Australia', 'India', 'France',
  'Canada', 'South Africa', 'Germany', 'Spain', 'Singapore', 'Japan', 'Brazil'
];

export interface InitialDatasetState {
  coreHR: CoreHRRecord[];
  payroll: PayrollRecord[];
  learning: LearningRecord[];
  accessDirectory: AccessDirectoryRecord[];
}

export function generateInitialEmiratesDatasets(): InitialDatasetState {
  const rand = createSeededRandom(420777);

  const coreHR: CoreHRRecord[] = [];
  const payroll: PayrollRecord[] = [];
  const learning: LearningRecord[] = [];
  const accessDirectory: AccessDirectoryRecord[] = [];

  const totalEmployees = 250;
  const jobs = EMIRATES_DATA_DICTIONARY.validJobCodes;
  const locations = EMIRATES_DATA_DICTIONARY.validLocations;

  for (let i = 1; i <= totalEmployees; i++) {
    const empIdNum = 1000 + i;
    const empId = `EK-${empIdNum}`;
    const firstName = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)];
    const lastName = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const fullName = `${firstName} ${lastName}`;

    const birthYear = 1970 + Math.floor(rand() * 30);
    const birthMonth = String(1 + Math.floor(rand() * 12)).padStart(2, '0');
    const birthDay = String(1 + Math.floor(rand() * 28)).padStart(2, '0');
    const dob = `${birthYear}-${birthMonth}-${birthDay}`;

    const nationality = rand() < 0.35 ? 'United Arab Emirates' : NATIONALITIES[Math.floor(rand() * NATIONALITIES.length)];
    const job = jobs[Math.floor(rand() * jobs.length)];
    const department = job.department;
    let grade = job.defaultGrade;
    const location = locations[Math.floor(rand() * locations.length)];

    const hireYear = 2012 + Math.floor(rand() * 12);
    const hireMonth = String(1 + Math.floor(rand() * 12)).padStart(2, '0');
    const hireDay = String(1 + Math.floor(rand() * 28)).padStart(2, '0');
    const hireDate = `${hireYear}-${hireMonth}-${hireDay}`;

    const isTerminated = i % 15 === 0;
    const status = isTerminated ? 'Terminated' : (i % 23 === 0 ? 'On Leave' : 'Active');
    const terminationDate = isTerminated ? `2026-0${1 + Math.floor(rand() * 8)}-15` : undefined;
    const managerId = `EK-${1000 + (Math.floor(rand() * 20) + 1)}`;
    const lastUpdated = `2026-09-${String(10 + Math.floor(rand() * 15)).padStart(2, '0')}`;

    // 1. Core HR Record
    // Planted errors on select records
    let coreHrGrade: string = grade;
    let coreHrDept: string = department;
    if (i === 12) {
      coreHrDept = 'OPS-OLD'; // Invalid department code
    }
    if (i === 45) {
      coreHrGrade = 'G99'; // Invalid grade code
    }

    coreHR.push({
      emp_id: empId,
      full_name: fullName,
      dob: (i % 8 === 0) ? `${birthDay}/${birthMonth}/${birthYear}` : dob, // Mixed date formats
      nationality,
      department: coreHrDept,
      job_code: job.code,
      grade: coreHrGrade,
      location,
      hire_date: hireDate,
      status,
      termination_date: terminationDate,
      manager_id: (i === 18) ? undefined : managerId, // Missing critical field
      last_updated: lastUpdated
    });

    // 2. Payroll Record
    const payrollId = `PAY-${8000 + i}`;
    const band = EMIRATES_DATA_DICTIONARY.salaryBands[grade as keyof typeof EMIRATES_DATA_DICTIONARY.salaryBands] || { min: 25000, max: 40000 };
    let basicSalary = Math.round((band.min + rand() * (band.max - band.min)) / 500) * 500;

    // Planted Salary / Grade mismatch
    let payrollGrade = grade;
    let payStatus = status === 'Terminated' ? 'Terminated' : 'Active';

    // Ghost record: Terminated in CoreHR, but active in Payroll
    if (i === 30 || i === 60) {
      payStatus = 'Active'; // Ghost payroll risk!
    }

    // Grade discrepancy: Payroll pays higher grade
    if (i === 14 || i === 88) {
      payrollGrade = 'EK-G10';
      basicSalary = 88000; // Out of band for original grade
    }

    // Missing IBAN
    const iban = (i === 22 || i === 77) ? '' : `AE${Math.floor(10 + rand() * 89)}033100000${Math.floor(10000000 + rand() * 89999999)}`;

    // Transliterated name in payroll
    let payrollName = fullName;
    if (fullName.includes('Mohammed')) payrollName = fullName.replace('Mohammed', 'Muhammad');
    if (fullName.includes('Fatima')) payrollName = fullName.replace('Fatima', 'Fatma');
    if (fullName.includes('Al-')) payrollName = fullName.replace('Al-', 'Al ');

    payroll.push({
      payroll_id: payrollId,
      emp_ref: empId,
      employee_name: payrollName,
      dob,
      grade: payrollGrade,
      cost_center: `CC-${department.substring(0, 3).toUpperCase()}-${Math.floor(100 + rand() * 899)}`,
      basic_salary_aed: basicSalary,
      bank_iban: iban,
      pay_status: payStatus,
      effective_date: hireDate
    });

    // 3. Learning Record
    const learnerId = `LRN-${5000 + i}`;
    const emailName = fullName.toLowerCase().replace(/[^a-z]/g, '.');
    const email = `${emailName}@emirates.com`;
    const certExpiry = (i % 7 === 0) ? '2026-02-01' : '2027-11-30'; // Expired cert for some
    const certStatus = (i % 7 === 0) ? 'Expired' : 'Valid';

    learning.push({
      learner_id: learnerId,
      name: fullName,
      email,
      job_code: job.code,
      department,
      mandatory_safety_cert: certStatus,
      cert_expiry_date: certExpiry,
      location
    });

    // 4. Access Directory Record
    const adGuid = `AD-${String(i).padStart(4, '0')}`;
    const username = emailName.replace(/\./g, '');
    let adStatus = (status === 'Terminated') ? 'Disabled' : 'Active';
    let badgeZone = location === 'DXB-T3' ? 'DXB-T3-Airside' : (location === 'DWC' ? 'DWC-Hangar' : 'DXB-HQ-Landside');

    // CRITICAL SECURITY RISK: Ghost employee with Active Airside Badge Access
    if (i === 15 || i === 45 || i === 90 || i === 135) {
      adStatus = 'Active'; // Active in directory despite terminated!
      badgeZone = 'DXB-T3-Airside'; // Critical security airside breach risk
    }

    accessDirectory.push({
      ad_guid: adGuid,
      username,
      display_name: fullName,
      email,
      department: (i === 33) ? 'Flight Operations' : department, // Department mismatch
      account_status: adStatus,
      badge_access_zone: badgeZone,
      last_login_date: `2026-10-0${1 + Math.floor(rand() * 9)}`,
      linked_emp_id: (i % 11 === 0) ? undefined : empId // Unlinked directory records for fuzzy resolver
    });
  }

  // Plant Duplicate Identities inside Core HR
  coreHR.push({
    emp_id: 'EK-9901',
    full_name: 'Muhammad Al Hashemi',
    dob: '1984-06-14',
    nationality: 'United Arab Emirates',
    department: 'Flight Operations',
    job_code: 'CAP-A380',
    grade: 'EK-G11',
    location: 'DXB-HQ',
    hire_date: '2016-04-01',
    status: 'Active',
    manager_id: 'EK-1002',
    last_updated: '2026-09-18'
  });

  coreHR.push({
    emp_id: 'EK-9902',
    full_name: 'Mohammed Al-Hashemi', // Near-duplicate identity
    dob: '1984-06-14',
    nationality: 'United Arab Emirates',
    department: 'Flight Operations',
    job_code: 'CAP-A380',
    grade: 'EK-G11',
    location: 'DXB-HQ',
    hire_date: '2016-04-01',
    status: 'Active',
    manager_id: 'EK-1002',
    last_updated: '2026-08-10'
  });

  return {
    coreHR,
    payroll,
    learning,
    accessDirectory
  };
}
