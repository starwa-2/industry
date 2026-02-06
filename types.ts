
export enum UserRole {
  OPERATOR = 'Operator',
  SUPERVISOR = 'Supervisor',
  ADMIN = 'Admin'
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  employeeId: string;
}

export interface JobTokens {
  jobNumber: string;
  batchNumber: string;
  processName: string;
  furnaceNumber: string;
  operatorCode: string;
  date: string;
  time: string;
  sequenceNumber: string;
  imageStage: string;
}

export interface CaptureSession {
  id: string;
  imageUrl: string;
  imageType: string;
  tokens: JobTokens;
  status: 'pending' | 'synced';
  timestamp: number;
  fileName: string;
  uploadedBy: string;
  uploaderRole: string;
}

export type ViewState = 'AUTH' | 'SIGNUP' | 'DASHBOARD' | 'VERIFY' | 'REPORTS' | 'SETTINGS' | 'PROFILE';
