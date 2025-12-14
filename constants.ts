import { User, UserRole, ChartDataPoint } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@nexus.com', role: UserRole.ADMIN, status: 'active', lastLogin: '2023-10-25T10:30:00Z', avatar: 'https://picsum.photos/100/100?random=1' },
  { id: '2', name: 'Bob Smith', email: 'bob@nexus.com', role: UserRole.USER, status: 'active', lastLogin: '2023-10-24T14:15:00Z', avatar: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: 'Charlie Brown', email: 'charlie@nexus.com', role: UserRole.USER, status: 'inactive', lastLogin: '2023-09-15T09:00:00Z', avatar: 'https://picsum.photos/100/100?random=3' },
  { id: '4', name: 'Diana Prince', email: 'diana@nexus.com', role: UserRole.ADMIN, status: 'active', lastLogin: '2023-10-25T08:45:00Z', avatar: 'https://picsum.photos/100/100?random=4' },
  { id: '5', name: 'Evan Wright', email: 'evan@nexus.com', role: UserRole.USER, status: 'active', lastLogin: '2023-10-23T16:20:00Z', avatar: 'https://picsum.photos/100/100?random=5' },
];

export const MOCK_CHART_DATA: ChartDataPoint[] = [
  { name: 'Jan', users: 400, revenue: 2400, active: 300 },
  { name: 'Feb', users: 300, revenue: 1398, active: 200 },
  { name: 'Mar', users: 200, revenue: 9800, active: 150 },
  { name: 'Apr', users: 278, revenue: 3908, active: 240 },
  { name: 'May', users: 189, revenue: 4800, active: 160 },
  { name: 'Jun', users: 239, revenue: 3800, active: 200 },
  { name: 'Jul', users: 349, revenue: 4300, active: 310 },
];

export const AI_SYSTEM_INSTRUCTION = `
You are an expert data analyst for a SaaS dashboard called NexusAdmin.
Your job is to analyze the provided JSON data representing user growth, revenue, and activity.
Provide a concise, 3-bullet point executive summary identifying trends and potential areas for improvement.
Keep the tone professional and business-oriented.
`;
