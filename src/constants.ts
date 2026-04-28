import { ResourceType, ResourceStatus, PriorityLevel, Resource, Request } from './types';

export const MOCK_RESOURCES: Resource[] = [
  {
    id: 'res-1',
    name: 'Main Medical Center',
    type: ResourceType.MEDICAL,
    quantity: 50,
    unit: 'ICU Beds',
    location: [40.7128, -74.0060],
    status: ResourceStatus.AVAILABLE,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'res-2',
    name: 'District Grid Station B',
    type: ResourceType.ENERGY,
    quantity: 1200,
    unit: 'MW',
    location: [40.7580, -73.9855],
    status: ResourceStatus.AVAILABLE,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'res-3',
    name: 'Emergency Food Reserve A',
    type: ResourceType.FOOD,
    quantity: 5000,
    unit: 'Units',
    location: [40.7306, -73.9352],
    status: ResourceStatus.AVAILABLE,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'res-4',
    name: 'Water Treatment Plant North',
    type: ResourceType.WATER,
    quantity: 80,
    unit: 'k Gallons',
    location: [40.7831, -73.9712],
    status: ResourceStatus.MAINTENANCE,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: 'res-5',
    name: 'Logistics Center West',
    type: ResourceType.TRANSPORT,
    quantity: 15,
    unit: 'Trucks',
    location: [40.7069, -74.0113],
    status: ResourceStatus.IN_TRANSIT,
    lastUpdated: new Date().toISOString(),
  }
];

export const MOCK_REQUESTS: Request[] = [
  {
    id: 'req-1',
    requesterName: 'St. Jude Hospital',
    type: ResourceType.MEDICAL,
    quantity: 5,
    location: [40.7484, -73.9857],
    priority: PriorityLevel.CRITICAL,
    timestamp: new Date().toISOString(),
    status: 'Pending',
    impactScore: 95
  },
  {
    id: 'req-2',
    requesterName: 'Community Center East',
    type: ResourceType.FOOD,
    quantity: 200,
    location: [40.7200, -73.9500],
    priority: PriorityLevel.MEDIUM,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'Pending',
    impactScore: 60
  }
];

export const CHART_COLORS = {
  [ResourceType.MEDICAL]: '#ef4444',
  [ResourceType.ENERGY]: '#eab308',
  [ResourceType.FOOD]: '#22c55e',
  [ResourceType.WATER]: '#3b82f6',
  [ResourceType.PERSONNEL]: '#a855f7',
  [ResourceType.TRANSPORT]: '#64748b'
};
