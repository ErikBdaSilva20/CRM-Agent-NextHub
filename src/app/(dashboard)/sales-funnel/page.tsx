'use client';

import { getOpportunities } from '@/app/actions/crm-actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { OpportunityStage } from '@/types';
import { useQuery } from '@tanstack/react-query';
import { Calendar, DollarSign, MoreHorizontal, Plus } from 'lucide-react';
import Link from 'next/link';

const STAGES: { label: string; value: OpportunityStage; color: string }[] = [
  { label: 'Descoberta', value: 'discovery', color: 'bg-blue-500' },
  { label: 'Proposta', value: 'proposal', color: 'bg-amber-500' },
  { label: 'Negociação', value: 'negotiation', color: 'bg-purple-500' },
  { label: 'Ganho', value: 'closed-won', color: 'bg-emerald-500' },
];

export default function SalesFunnelPage() {
  const { data: opportunities, isLoading } = useQuery({
    queryKey: ['opportunities'],
    queryFn: () => getOpportunities(),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-96 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Funil de Vendas</h1>
          <p className="text-muted-foreground">Acompanhe o progresso das suas negociações.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Nova Oportunidade
        </Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => (
          <div key={stage.value} className="min-w-[300px] flex-1">
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${stage.color}`} />
                <h2 className="font-semibold">{stage.label}</h2>
                <Badge variant="secondary">
                  {opportunities?.filter((o) => o.stage === stage.value).length || 0}
                </Badge>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-3">
              {opportunities
                ?.filter((o) => o.stage === stage.value)
                .map((opportunity) => (
                  <Link key={opportunity.id} href={`/customers/${opportunity.customerId}`}>
                    <Card className="cursor-pointer hover:border-primary/50 transition-colors mb-3">
                      <CardHeader className="p-4 pb-2">
                        <CardTitle className="text-sm font-bold">{opportunity.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <DollarSign className="h-3 w-3 mr-1" />
                            {opportunity.value.toLocaleString('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            })}
                          </div>
                          <Badge variant="outline" className="text-[10px] py-0">
                            {opportunity.probability}%
                          </Badge>
                        </div>
                        <div className="flex items-center text-[10px] text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          Prev: {opportunity.expectedCloseDate.toLocaleDateString('pt-BR')}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              <Button
                variant="ghost"
                className="w-full justify-start text-muted-foreground border-dashed border-2 h-12"
              >
                <Plus className="h-4 w-4 mr-2" /> Adicionar card
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
