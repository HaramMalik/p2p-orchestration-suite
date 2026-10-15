import { DataDictionary, GradeCode, DepartmentCode, LocationCode } from './types';

export const EMIRATES_DATA_DICTIONARY: DataDictionary = {
  validGrades: [
    'EK-G1', 'EK-G2', 'EK-G3', 'EK-G4',
    'EK-G5', 'EK-G6', 'EK-G7', 'EK-G8',
    'EK-G9', 'EK-G10', 'EK-G11', 'EK-G12'
  ],
  validDepartments: [
    'Flight Operations',
    'Engineering',
    'Cabin Crew',
    'Commercial',
    'IT & Digital',
    'Ground Services'
  ],
  validLocations: ['DXB-HQ', 'DXB-T3', 'DWC', 'LHR', 'SIN'],
  validJobCodes: [
    { code: 'CAP-A380', title: 'Senior Captain A380', defaultGrade: 'EK-G11', department: 'Flight Operations' },
    { code: 'FO-B777', title: 'First Officer B777', defaultGrade: 'EK-G9', department: 'Flight Operations' },
    { code: 'ENG-AVN', title: 'Licensed Aircraft Engineer (Avionics)', defaultGrade: 'EK-G8', department: 'Engineering' },
    { code: 'ENG-MEC', title: 'Line Maintenance Specialist', defaultGrade: 'EK-G7', department: 'Engineering' },
    { code: 'CC-PUR', title: 'In-Flight Service Manager (Purser)', defaultGrade: 'EK-G6', department: 'Cabin Crew' },
    { code: 'CC-ATT', title: 'Cabin Crew Attendant', defaultGrade: 'EK-G4', department: 'Cabin Crew' },
    { code: 'COM-REV', title: 'Yield & Revenue Optimization Manager', defaultGrade: 'EK-G8', department: 'Commercial' },
    { code: 'COM-SAL', title: 'Cargo Key Account Executive', defaultGrade: 'EK-G6', department: 'Commercial' },
    { code: 'IT-ARCH', title: 'Enterprise Cloud Solutions Architect', defaultGrade: 'EK-G10', department: 'IT & Digital' },
    { code: 'IT-DEV', title: 'Full-Stack Software Engineer', defaultGrade: 'EK-G7', department: 'IT & Digital' },
    { code: 'GS-RAMP', title: 'Airside Ramp Operations Supervisor', defaultGrade: 'EK-G6', department: 'Ground Services' },
    { code: 'GS-AGT', title: 'Passenger Services Duty Officer', defaultGrade: 'EK-G5', department: 'Ground Services' },
  ],
  salaryBands: {
    'EK-G1': { min: 4500, max: 7000 },
    'EK-G2': { min: 6500, max: 9500 },
    'EK-G3': { min: 8500, max: 13000 },
    'EK-G4': { min: 11000, max: 17000 },
    'EK-G5': { min: 15000, max: 23000 },
    'EK-G6': { min: 20000, max: 32000 },
    'EK-G7': { min: 28000, max: 42000 },
    'EK-G8': { min: 38000, max: 56000 },
    'EK-G9': { min: 48000, max: 72000 },
    'EK-G10': { min: 65000, max: 95000 },
    'EK-G11': { min: 85000, max: 130000 },
    'EK-G12': { min: 110000, max: 180000 },
  }
};
