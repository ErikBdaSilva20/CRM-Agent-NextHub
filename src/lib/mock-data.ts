import { Customer, DashboardStats, Lead, Opportunity, Task } from '@/types';

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: '1',
    name: 'Alex Silva',
    email: 'alex@techcorp.com',
    phone: '(11) 98888-7777',
    company: 'TechCorp',
    status: 'active',
    avatar: 'https://github.com/shadcn.png',
    createdAt: new Date('2023-01-15'),
    updatedAt: new Date('2023-01-15'),
  },
  {
    id: '2',
    name: 'Beatriz Santos',
    email: 'beatriz@designhub.io',
    phone: '(21) 97777-6666',
    company: 'DesignHub',
    status: 'active',
    createdAt: new Date('2023-02-20'),
    updatedAt: new Date('2023-02-20'),
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    email: 'carlos@buildit.com',
    phone: '(31) 96666-5555',
    company: 'BuildIt',
    status: 'lead',
    createdAt: new Date('2023-03-10'),
    updatedAt: new Date('2023-03-10'),
  },
  {
    id: '4',
    name: 'Daniela Lima',
    email: 'daniela@fintech.com',
    phone: '(41) 95555-4444',
    company: 'FinTech',
    status: 'prospect',
    createdAt: new Date('2023-04-05'),
    updatedAt: new Date('2023-04-05'),
  },
  // Add more as needed
];

export const MOCK_LEADS: Lead[] = [
  {
    id: '1',
    name: 'Eduardo Rocha',
    email: 'eduardo@startup.co',
    company: 'StartupCo',
    source: 'LinkedIn',
    status: 'qualified',
    value: 5000,
    createdAt: new Date('2023-05-12'),
  },
  {
    id: '2',
    name: 'Fernanda Costa',
    email: 'fernanda@retail.com',
    company: 'Retail Global',
    source: 'Website',
    status: 'new',
    value: 12000,
    createdAt: new Date('2023-05-15'),
  },
];

export const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    title: 'Expansão de Licenças - TechCorp',
    stage: 'proposal',
    value: 25000,
    probability: 60,
    expectedCloseDate: new Date('2023-07-30'),
    customerId: '1',
    createdAt: new Date('2023-05-10'),
  },
  {
    id: '2',
    title: 'Projeto de Consultoria - DesignHub',
    stage: 'discovery',
    value: 15000,
    probability: 20,
    expectedCloseDate: new Date('2023-08-15'),
    customerId: '2',
    createdAt: new Date('2023-05-14'),
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Ligar para Alex sobre proposta',
    description: 'Discutir os detalhes da expansão de licenças',
    dueDate: new Date('2023-05-20'),
    status: 'todo',
    priority: 'high',
    customerId: '1',
    createdAt: new Date('2023-05-18'),
  },
  {
    id: '2',
    title: 'Enviar e-mail de boas-vindas',
    dueDate: new Date('2023-05-19'),
    status: 'completed',
    priority: 'medium',
    customerId: '2',
    createdAt: new Date('2023-05-17'),
  },
];

export const MOCK_STATS: DashboardStats = {
  totalCustomers: 124,
  totalLeads: 45,
  activeOpportunities: 12,
  totalRevenue: 450000,
  revenueGrowth: 15.2,
  customersGrowth: 8.4,
};
