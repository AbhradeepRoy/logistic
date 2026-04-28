export enum ResourceType {
  MEDICAL = 'Medical',
  ENERGY = 'Energy',
  FOOD = 'Food',
  WATER = 'Water',
  PERSONNEL = 'Personnel',
  TRANSPORT = 'Transport'
}

export enum PriorityLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export enum ResourceStatus {
  AVAILABLE = 'Available',
  ALLOCATED = 'Allocated',
  IN_TRANSIT = 'In Transit',
  DEPLETED = 'Depleted',
  MAINTENANCE = 'Maintenance'
}

export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  quantity: number;
  unit: string;
  location: [number, number];
  status: ResourceStatus;
  lastUpdated: string;
}

export interface Request {
  id: string;
  requesterName: string;
  type: ResourceType;
  quantity: number;
  location: [number, number];
  priority: PriorityLevel;
  timestamp: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Fulfilled';
  impactScore?: number; // Calculated by AI
}

export interface AllocationSuggestion {
  id: string;
  requestId: string;
  resourceId: string;
  quantity: number;
  reasoning: string;
  efficiencyScore: number;
  eta: string;
}

export type ViewType = 'dashboard' | 'map' | 'engine' | 'history' | 'settings';
export type UserRole = 'Admin' | 'Provider' | 'Requester';

export interface AppState {
  isEmergencyMode: boolean;
  activeView: ViewType;
  role: UserRole;
}
