'use client';

import { getDashboardStats } from '@/app/actions/crm-actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { useQuery } from '@tanstack/react-query';
import { Calendar, Download } from 'lucide-react';
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from 'recharts';

const revenueData = [
  { month: 'Jan', actual: 4000, target: 4500 },
  { month: 'Fev', actual: 5000, target: 4800 },
  { month: 'Mar', actual: 2000, target: 5000 },
  { month: 'Abr', actual: 2780, target: 5200 },
  { month: 'Mai', actual: 1890, target: 5400 },
  { month: 'Jun', actual: 2390, target: 5600 },
];

const sourceData = [
  { name: 'LinkedIn', value: 400, color: 'hsl(var(--primary))' },
  { name: 'Website', value: 300, color: 'hsl(var(--chart-2))' },
  { name: 'Indicação', value: 200, color: 'hsl(var(--chart-3))' },
  { name: 'Outros', value: 100, color: 'hsl(var(--chart-4))' },
];

const chartConfig = {
  actual: {
    label: 'Realizado',
    color: 'hsl(var(--primary))',
  },
  target: {
    label: 'Meta',
    color: 'hsl(var(--muted-foreground))',
  },
} satisfies ChartConfig;

export default function ReportsPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['reports-stats'],
    queryFn: () => getDashboardStats(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">Análise detalhada de performance e vendas.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Calendar className="h-4 w-4" /> Últimos 6 meses
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" /> Exportar PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Performance de Vendas vs Meta</CardTitle>
            <CardDescription>Comparativo mensal de receita bruta.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `R$${value}`}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="var(--color-actual)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="var(--color-target)"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Origem dos Leads</CardTitle>
            <CardDescription>Distribuição por canal de aquisição.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {sourceData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conversão de Funil</CardTitle>
          <CardDescription>Taxa de sucesso em cada etapa do processo.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {[
              { stage: 'Descoberta para Proposta', rate: 65, color: 'bg-blue-500' },
              { stage: 'Proposta para Negociação', rate: 42, color: 'bg-amber-500' },
              { stage: 'Negociação para Ganho', rate: 28, color: 'bg-emerald-500' },
            ].map((item) => (
              <div key={item.stage} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{item.stage}</span>
                  <span>{item.rate}%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} transition-all duration-1000`}
                    style={{ width: `${item.rate}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
