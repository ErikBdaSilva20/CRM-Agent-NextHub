'use client';

import { getCustomers, getOpportunities, getTasks } from '@/app/actions/crm-actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  Building,
  Calendar,
  Edit,
  History,
  Mail,
  Phone,
  Plus,
  Target,
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

export default function CustomerDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: customers, isLoading: loadingCustomers } = useQuery({
    queryKey: ['customers'],
    queryFn: () => getCustomers(),
  });

  const { data: tasks, isLoading: loadingTasks } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => getTasks(),
  });

  const { data: opportunities, isLoading: loadingOpps } = useQuery({
    queryKey: ['opportunities'],
    queryFn: () => getOpportunities(),
  });

  const customer = customers?.find((c) => c.id === id);
  const customerTasks = tasks?.filter((t) => t.customerId === id);
  const customerOpps = opportunities?.filter((o) => o.customerId === id);

  if (loadingCustomers || loadingTasks || loadingOpps) {
    return <Skeleton className="h-[600px] w-full" />;
  }

  if (!customer) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h2 className="text-xl font-bold">Cliente não encontrado</h2>
        <Button onClick={() => router.back()}>Voltar</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">Detalhes do Cliente</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1 h-fit">
          <CardHeader className="text-center">
            <Avatar className="h-24 w-24 mx-auto mb-4 border-4 border-primary/10">
              <AvatarImage src={customer.avatar} />
              <AvatarFallback className="text-2xl">
                {customer.name.substring(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <CardTitle className="text-2xl">{customer.name}</CardTitle>
            <CardDescription>{customer.company}</CardDescription>
            <div className="pt-4 flex justify-center gap-2">
              <Badge className="bg-emerald-500">{customer.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6 mt-6 border-t">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{customer.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{customer.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span>{customer.company}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>Desde {customer.createdAt.toLocaleDateString('pt-BR')}</span>
            </div>
            <Separator />
            <div className="flex gap-2">
              <Button className="flex-1 gap-2" size="sm">
                <Edit className="h-4 w-4" /> Editar
              </Button>
              <Button variant="outline" size="sm">
                Ações
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-2 space-y-6">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="opportunities">Oportunidades</TabsTrigger>
              <TabsTrigger value="tasks">Tarefas</TabsTrigger>
              <TabsTrigger value="timeline">Histórico</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Vendas Totais
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">R$ 25.400,00</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Última Compra
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">há 12 dias</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Sobre a Empresa</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Nenhuma descrição adicionada para {customer.company}. Adicione notas sobre o
                    perfil do cliente e preferências de negócio.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="opportunities" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div className="space-y-1">
                    <CardTitle>Negociações em Aberto</CardTitle>
                    <CardDescription>Oportunidades vinculadas a este cliente.</CardDescription>
                  </div>
                  <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" /> Nova
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {customerOpps?.map((opp) => (
                    <div
                      key={opp.id}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Target className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{opp.title}</p>
                          <p className="text-xs text-muted-foreground">Estágio: {opp.stage}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-emerald-600">
                          {opp.value.toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          {opp.probability}% Probabilidade
                        </p>
                      </div>
                    </div>
                  ))}
                  {!customerOpps?.length && (
                    <p className="text-center py-6 text-sm text-muted-foreground">
                      Nenhuma oportunidade ativa.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="mt-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                  <div className="space-y-1">
                    <CardTitle>Tarefas Agendadas</CardTitle>
                    <CardDescription>Próximas ações com este cliente.</CardDescription>
                  </div>
                  <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" /> Tarefa
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {customerTasks?.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-slate-50/50"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium">{task.title}</p>
                        <p className="text-[10px] text-muted-foreground">
                          Vence em {task.dueDate.toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <Badge
                        variant={task.status === 'completed' ? 'secondary' : 'default'}
                        className="text-[10px]"
                      >
                        {task.status}
                      </Badge>
                    </div>
                  ))}
                  {!customerTasks?.length && (
                    <p className="text-center py-6 text-sm text-muted-foreground">
                      Nenhuma tarefa pendente.
                    </p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Linha do Tempo</CardTitle>
                  <CardDescription>Histórico de interações registradas.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {[
                    {
                      date: 'Hoje',
                      action: 'E-mail enviado',
                      desc: 'Enviado acompanhamento de proposta para financeiro.',
                    },
                    {
                      date: 'Ontem',
                      action: 'Mudança de estágio',
                      desc: "Oportunidade avançou para 'Negociação'.",
                    },
                    {
                      date: '10 Jan',
                      action: 'Reunião Presencial',
                      desc: 'Apresentação técnica do sistema para diretoria.',
                    },
                  ].map((event, i) => (
                    <div key={i} className="flex gap-4 relative">
                      {i !== 2 && (
                        <div className="absolute left-[15px] top-[30px] bottom-[-20px] w-0.5 bg-slate-100" />
                      )}
                      <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 z-10">
                        <History className="h-4 w-4 text-slate-500" />
                      </div>
                      <div className="space-y-1 pt-1">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase">
                          {event.date}
                        </p>
                        <p className="text-sm font-semibold">{event.action}</p>
                        <p className="text-xs text-muted-foreground">{event.desc}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
