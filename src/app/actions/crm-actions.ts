'use server';

import {
  MOCK_CUSTOMERS,
  MOCK_LEADS,
  MOCK_OPPORTUNITIES,
  MOCK_STATS,
  MOCK_TASKS,
} from '@/lib/mock-data';
import { Customer } from '@/types';
import { revalidatePath } from 'next/cache';

// Simulating database delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * FUTURE BACKEND CONNECTION:
 * Here you will replace the mock data calls with Prisma client calls.
 * Example: return await prisma.customer.findMany();
 */

// CUSTOMERS
export async function getCustomers() {
  await delay(500); // Simulate network latency
  return MOCK_CUSTOMERS;
}

export async function createCustomer(data: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) {
  await delay(1000);
  const newCustomer: Customer = {
    ...data,
    id: Math.random().toString(36).substring(7),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  MOCK_CUSTOMERS.push(newCustomer);
  revalidatePath('/customers');
  return newCustomer;
}

// LEADS
export async function getLeads() {
  await delay(500);
  return MOCK_LEADS;
}

// OPPORTUNITIES
export async function getOpportunities() {
  await delay(500);
  return MOCK_OPPORTUNITIES;
}

// TASKS
export async function getTasks() {
  await delay(500);
  return MOCK_TASKS;
}

// DASHBOARD STATS
export async function getDashboardStats() {
  await delay(800);
  return MOCK_STATS;
}
