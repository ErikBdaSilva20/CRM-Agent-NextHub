'use client';

import { getLeads } from '@/app/actions/crm-actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Building, Edit, Mail, Target } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

export default function LeadDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const { data: leads, isLoading } = useQuery({
    queryKey: ['leads'],
    queryFn: () => getLeads(),
  });

  const lead = leads?.find((l) => l.id === id);

  if (isLoading) {
    return <Skeleton className="h-[400px] w-full" />;
  }

  if (!lead) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <h2 className="text-xl font-bold">Lead não encontrado</h2>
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
        <h1 className="text-3xl font-bold tracking-tight">Detalhes do Lead</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl">{lead.name}</CardTitle>
                <CardDescription>{lead.company}</CardDescription>
              </div>
              <Badge className="bg-blue-500">{lead.status}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 pt-6 mt-6 border-t">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span>{lead.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span>{lead.company}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span>Fonte: {lead.source}</span>
            </div>
            <div className="pt-4 flex gap-2">
              <Button className="flex-1 gap-2">
                <Edit className="h-4 w-4" /> Editar
              </Button>
              <Button variant="outline" className="flex-1 gap-2">
                <ArrowRight className="h-4 w-4" /> Converter em Cliente
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informações do Negócio</CardTitle>
            <CardDescription>Expectativas e valor estimado.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Valor Estimado</p>
              <p className="text-2xl font-bold text-emerald-600">
                {lead.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Data de Criação</p>
              <p className="text-sm">{lead.createdAt.toLocaleDateString('pt-BR')}</p>
            </div>
            <Separator />
            <div className="space-y-2">
              <p className="text-sm font-medium">Notas</p>
              <p className="text-sm text-muted-foreground italic">
                "Interessado em plano corporativo para 50 usuários. Requer apresentação técnica na
                próxima semana."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
