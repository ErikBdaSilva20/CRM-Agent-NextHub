'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Book, FileText, LifeBuoy, MessageSquare, Search } from 'lucide-react';

export default function HelpPage() {
  const faqs = [
    {
      question: 'Como importar minha lista de clientes?',
      answer:
        "Você pode importar clientes via arquivo CSV acessando a página de Clientes e clicando no botão 'Importar' ao lado de 'Novo Cliente'.",
    },
    {
      question: 'Como configurar as etapas do funil de vendas?',
      answer:
        'Atualmente as etapas são pré-definidas, mas em breve você poderá personalizá-las em Configurações > Funil.',
    },
    {
      question: 'O CRM Master integra com o Google Agenda?',
      answer: 'Sim, você pode habilitar a integração em Configurações > Integrações.',
    },
    {
      question: 'Como gerar relatórios personalizados?',
      answer:
        'Na página de Relatórios, use os filtros no topo para definir o período e os KPIs que deseja analisar.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2 py-10 bg-primary/5 rounded-2xl border">
        <h1 className="text-3xl font-bold tracking-tight">Como podemos ajudar?</h1>
        <p className="text-muted-foreground max-w-lg mx-auto">
          Pesquise em nossa base de conhecimento ou entre em contato com nosso suporte.
        </p>
        <div className="relative w-full max-w-md mx-auto mt-6">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Descreva seu problema ou dúvida..." className="pl-10 h-12" />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="hover:border-primary transition-colors cursor-pointer">
          <CardHeader className="text-center">
            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Book className="h-6 w-6" />
            </div>
            <CardTitle>Documentação</CardTitle>
            <CardDescription>Guias completos sobre todas as funcionalidades.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:border-primary transition-colors cursor-pointer">
          <CardHeader className="text-center">
            <div className="h-12 w-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-6 w-6" />
            </div>
            <CardTitle>Tutoriais</CardTitle>
            <CardDescription>Vídeos rápidos de como começar a usar o CRM.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="hover:border-primary transition-colors cursor-pointer">
          <CardHeader className="text-center">
            <div className="h-12 w-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-6 w-6" />
            </div>
            <CardTitle>Suporte Chat</CardTitle>
            <CardDescription>Fale em tempo real com nossos especialistas.</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Perguntas Frequentes (FAQ)</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card className="bg-slate-900 text-white">
        <CardContent className="p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Ainda precisa de ajuda?</h2>
            <p className="text-slate-400">
              Nossa equipe de suporte técnico está disponível 24/7 para você.
            </p>
          </div>
          <Button variant="secondary" size="lg" className="gap-2">
            <LifeBuoy className="h-5 w-5" /> Abrir Chamado
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
