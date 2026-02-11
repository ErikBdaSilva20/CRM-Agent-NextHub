export type CustomerStatus = 'active' | 'inactive' | 'lead' | 'prospect';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: CustomerStatus;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'lost' | 'converted';

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  source: string;
  status: LeadStatus;
  value: number;
  customerId?: string;
  createdAt: Date;
}

export type OpportunityStage =
  | 'discovery'
  | 'proposal'
  | 'negotiation'
  | 'closed-won'
  | 'closed-lost';

export interface Opportunity {
  id: string;
  title: string;
  stage: OpportunityStage;
  value: number;
  probability: number; // 0 to 100
  expectedCloseDate: Date;
  customerId: string;
  createdAt: Date;
}

export type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'cancelled';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  customerId?: string;
  createdAt: Date;
}

export interface DashboardStats {
  totalCustomers: number;
  totalLeads: number;
  activeOpportunities: number;
  totalRevenue: number;
  revenueGrowth: number;
  customersGrowth: number;
}
