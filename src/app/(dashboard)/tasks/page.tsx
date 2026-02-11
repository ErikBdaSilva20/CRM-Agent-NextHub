'use client';

import { getCustomers, getTasks } from '@/app/actions/crm-actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useQuery } from '@tanstack/react-query';
import { AlertCircle, Clock, MoreHorizontal, Plus } from 'lucide-react';
import Link from 'next/link';

export default function TasksPage() {
  const {
    data: tasks,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => getTasks(),
  });

  const { data: customers } = useQuery({
    queryKey: ['customers'],
    queryFn: () => getCustomers(),
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return (
          <Badge variant="destructive" className="text-[10px]">
            Alta
          </Badge>
        );
      case 'medium':
        return (
          <Badge variant="secondary" className="text-[10px] bg-amber-100 text-amber-700">
            Média
          </Badge>
        );
      case 'low':
        return (
          <Badge variant="secondary" className="text-[10px] bg-emerald-100 text-emerald-700">
            Baixa
          </Badge>
        );
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <h2 className="text-xl font-bold">Erro ao carregar tarefas</h2>
        <p className="text-muted-foreground">Tente recarregar a página ou contate o suporte.</p>
        <Button onClick={() => window.location.reload()}>Recarregar</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tarefas e Agenda</h1>
          <p className="text-muted-foreground">Acompanhe seus compromissos e pendências.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Nova Tarefa
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Próximas Tarefas</CardTitle>
            <CardDescription>
              Você tem {tasks?.filter((t) => t.status !== 'completed').length || 0} pendências.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {tasks?.map((task) => {
                  const customer = customers?.find((c) => c.id === task.customerId);
                  return (
                    <div
                      key={task.id}
                      className="flex items-start gap-4 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                    >
                      <Checkbox checked={task.status === 'completed'} className="mt-1" />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}
                          >
                            {task.title}
                          </span>
                          {getPriorityBadge(task.priority)}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {task.description}
                        </p>
                        <div className="flex items-center gap-3 pt-1 text-[10px] text-muted-foreground">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {task.dueDate.toLocaleDateString('pt-BR')}
                          </span>
                          {customer && (
                            <Link
                              href={`/customers/${customer.id}`}
                              className="text-primary hover:underline"
                            >
                              {customer.name}
                            </Link>
                          )}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  );
                })}
                {tasks?.length === 0 && (
                  <div className="text-center py-10 text-muted-foreground">
                    Tudo limpo! Nenhuma tarefa pendente.
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Agenda</CardTitle>
            <CardDescription>Fevereiro 2026</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-muted/20 border rounded-lg text-center text-sm text-muted-foreground italic">
              Seu calendário será sincronizado aqui.
            </div>
            <Separator />
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Eventos de Hoje</h3>
              <div className="space-y-3">
                <div className="flex gap-3 text-xs p-2 rounded hover:bg-muted/50 transition-colors">
                  <div className="w-1 bg-primary rounded-full" />
                  <div>
                    <p className="font-medium text-primary">Reunião de Alinhamento</p>
                    <p className="text-muted-foreground">14:00 - 15:00</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs p-2 rounded hover:bg-muted/50 transition-colors">
                  <div className="w-1 bg-amber-500 rounded-full" />
                  <div>
                    <p className="font-medium text-amber-600">Proposta com TechCorp</p>
                    <p className="text-muted-foreground">16:30 - 17:00</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
