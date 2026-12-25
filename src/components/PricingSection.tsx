'use client';

import React, { useState } from 'react';
import ScrollReveal from '@/components/ScrollReveal';
import {
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Calendar,
  Bot,
  LayoutDashboard,
  CreditCard,
  Star,
  FileText,
} from 'lucide-react';
import { parseTrialUrl } from '@/content/trialPlans';
import type { TrialProductId } from '@/content/trialPlans';

interface PricingSectionProps {
  onOpenTrial: (product?: TrialProductId, plan?: string) => void;
}

export default function PricingSection({ onOpenTrial }: PricingSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [activeCategory, setActiveCategory] = useState<
    'combo' | 'destrava' | 'agenda' | 'atende' | 'cobranca' | 'reputacao' | 'ged'
  >('combo');

  // ==========================================
  // Planos oficiais 100% alinhados com o site da AllLogic Online
  // ==========================================

  const comboPlans = [
    {
      name: 'Combo Agillex Hub Pro',
      target: 'Solução Completa Unificada',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Tudo o que sua empresa precisa para atender com IA, agendar horários e gerenciar vendas.',
      priceMonthly: '249,90',
      priceYearly: '199,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 2.398,80/ano)',
      yearlySavings: 'Economize R$ 600 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=combo&plano=combo&trial=true',
      features: [
        'Atendimento Inteligente com IA no WhatsApp (até 2.000 conversas/mês)',
        'Agillex Agenda Pro para equipe de até 5 profissionais',
        'Página pública exclusiva aberta 24/7 com link personalizado',
        'Sincronização bidirecional em tempo real com Google Calendar',
        'Confirmações e lembretes automáticos no WhatsApp',
        'Agillex CRM Kanban com leads e estágios ilimitados',
        'Agillex Pay com taxa fixa de apenas R$ 1,99 por transação Pix',
        'Transbordo humano em 1 clique com histórico preservado',
        'Base de conhecimento RAG personalizada para o seu negócio',
        'Suporte prioritário e onboarding guiado pela AllLogic Online',
      ],
      cta: 'Iniciar 14 Dias Grátis do Combo',
    },
    {
      name: 'Agillex Hub Corporativo / Redes',
      target: 'Grandes Clínicas, Franquias e Redes',
      badge: 'GRANDES OPERAÇÕES',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Para empresas com mais de 10 profissionais, múltiplas filiais ou altíssimo volume.',
      priceMonthly: 'Sob Consulta',
      priceYearly: 'Sob Consulta',
      periodMonthly: 'projeto sob medida',
      periodYearly: 'projeto sob medida',
      yearlySavings: 'Condições personalizadas para redes',
      checkoutUrl: 'https://wa.me/5511966381915?text=Olá,%20gostaria%20de%20um%20plano%20corporativo%20do%20Agillex',
      features: [
        'Múltiplas filiais e profissionais ilimitados',
        'Mais de 10.000 conversas com IA no WhatsApp',
        'Painel corporativo com relatórios consolidados de matriz e filiais',
        'Integração direta com ERPs, prontuários eletrônicos e sistemas legados',
        'SLA de atendimento de até 2 horas',
        'Gerente de contas dedicado da AllLogic Online',
      ],
      cta: 'Falar com Consultor Corporativo',
    },
  ];

  const destravaPlans = [
    {
      name: 'Combo Agillex Destrava',
      target: 'Captação, Agenda & 5 Estrelas no Google',
      badge: 'COMBO CONVERSÃO LOCAL',
      badgeColor: '#00F5D4',
      popular: true,
      tagline:
        'Unifica Agillex Atende Pro + Agillex Agenda Pro + CRM Kanban + Agillex Reputação Pro (de R$ 369,70/mês avulso por R$ 249,90/mês).',
      priceMonthly: '249,90',
      priceYearly: '199,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 2.398,80/ano)',
      yearlySavings: 'Economize R$ 600 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=destrava&plano=destrava&trial=true',
      features: [
        'Agillex Atende Pro no WhatsApp Oficial 24/7 (até 2.000 conversas/mês, texto e áudio)',
        'Agillex Agenda Pro para equipe de até 5 profissionais + Google Calendar em tempo real',
        'Agillex CRM Kanban integrado para gestão visual dos leads',
        'Agillex Reputação Pro (até 250 convites/mês + filtro protetor + respostas IA no Google)',
        'Confirmações e lembretes automáticos via WhatsApp para reduzir faltas',
        '14 dias de teste grátis — sem fidelidade no plano mensal',
      ],
      cta: 'Iniciar 14 Dias Grátis do Destrava',
    },
  ];

  const agendaPlans = [
    {
      name: 'Agenda 1 Profissional',
      target: 'Manicures, Barbeiros, Terapeutas e Autônomos',
      badge: 'AUTÔNOMOS',
      badgeColor: '#38BDF8',
      popular: false,
      tagline: 'Ideal para profissionais autônomos e estúdios individuais com foco em simplicidade.',
      priceMonthly: '49,90',
      priceYearly: '39,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 478,80/ano)',
      yearlySavings: 'Economize 20% no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=agenda&plano=agenda_inicial&trial=true',
      features: [
        '1 Profissional com agenda própria exclusiva',
        'Clientes, serviços e agendamentos ILIMITADOS',
        'Página pública exclusiva aberta 24/7 (agenda.agillex.com.br/seu-nome)',
        'Sincronização em tempo real com Google Calendar',
        'Notificações e confirmações automáticas no WhatsApp',
        'Painel administrativo com visão diária, semanal e mensal',
        'Gestão de horários e intervalos de trabalho',
        '14 dias de teste grátis — sem cartão de crédito',
      ],
      cta: 'Começar 14 Dias Grátis',
    },
    {
      name: 'Agenda Até 5 Profissionais',
      target: 'Barbearias, Clínicas e Salões com Equipe',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Para barbearias, clínicas, salões e estúdios com equipe em crescimento.',
      priceMonthly: '99,90',
      priceYearly: '79,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 958,80/ano)',
      yearlySavings: 'Economize 20% no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=agenda&plano=agenda_intermediario&trial=true',
      features: [
        'Até 5 Profissionais com agendas independentes',
        'Clientes, serviços e agendamentos ILIMITADOS',
        'Página pública exclusiva com seleção de profissional',
        'Sincronização em tempo real com Google Calendar de toda a equipe',
        'Notificações e confirmações automáticas via WhatsApp',
        'Gestão de escalas, jornadas individuais e intervalos',
        'Painel administrativo com relatórios operacionais',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar 14 Dias Grátis',
    },
    {
      name: 'Agenda Até 10 Profissionais',
      target: 'Clínicas Médicas e Odontológicas Maiores',
      badge: 'GRANDES EQUIPES',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Para clínicas e estabelecimentos com equipe ampla e múltiplos atendimentos.',
      priceMonthly: '169,90',
      priceYearly: '139,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 1.678,80/ano)',
      yearlySavings: 'Economize 18% no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=agenda&plano=agenda_avancado&trial=true',
      features: [
        'Até 10 Profissionais com agendas independentes',
        'Clientes, serviços e agendamentos ILIMITADOS',
        'Página pública com distribuição inteligente de horários',
        'Sincronização de todas as agendas no Google Calendar',
        'Disparo prioritário de confirmações no WhatsApp',
        'Relatórios gerenciais e controle avançado de ocupação',
        'Suporte técnico prioritário',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar 14 Dias Grátis',
    },
  ];

  const atendePlans = [
    {
      name: 'Atende Start',
      target: 'Autônomos e Pequenos Negócios',
      badge: 'ATÉ 500 CONVERSAS',
      badgeColor: '#38BDF8',
      popular: false,
      tagline: 'Ideal para profissionais autônomos, estúdios e consultórios com fluxo moderado.',
      priceMonthly: '99,90',
      priceYearly: '79,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 958,80/ano)',
      yearlySavings: 'Economize 20% no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=atendimento&plano=starter&trial=true',
      features: [
        'Até 500 conversas/mês no WhatsApp Oficial',
        'Atendimento inteligente com IA 24 horas por dia',
        'Compreensão de áudios de voz e mensagens de texto',
        'Transbordo automático para atendente humano',
        'Memória contextual e tom de voz personalizado',
        'Sem cobrança oculta de tokens de IA',
        'Sem taxa de setup ou custos de implantação',
      ],
      cta: 'Assinar Starter Online',
    },
    {
      name: 'Atende Pro',
      target: 'Clínicas, Escritórios e Empresas',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Para clínicas, escritórios e empresas com equipe e maior fluxo diário no WhatsApp.',
      priceMonthly: '179,90',
      priceYearly: '149,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 1.798,80/ano)',
      yearlySavings: 'Economize R$ 360 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=atendimento&plano=pro&trial=true',
      features: [
        'Até 2.000 conversas/mês no WhatsApp Oficial',
        'Atendimento inteligente com IA 24 horas por dia',
        'Compreensão avançada de áudios de voz e texto',
        'Transbordo inteligente para equipe humana',
        'Integração direta com o Agillex Agenda',
        'Prioridade de suporte e configuração guiada',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Assinar Pro Online',
    },
    {
      name: 'Atende Combo',
      target: 'Atendimento IA + Agillex Agenda Pro',
      badge: 'COMBO COMPLETO',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Atendimento inteligente com IA combinado ao Agillex Agenda Pro para equipes de até 5 profissionais.',
      priceMonthly: '249,90',
      priceYearly: '199,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 2.398,80/ano)',
      yearlySavings: 'Economize R$ 600 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=atendimento&plano=atende-combo&trial=true',
      features: [
        'Até 2.000 conversas/mês no WhatsApp Oficial',
        'Agillex Agenda Pro para até 5 profissionais',
        'CRM Kanban integrado para gestão comercial',
        'Confirmações e lembretes automáticos no WhatsApp',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar 14 Dias Grátis do Combo',
    },
  ];

  const cobrancaPlans = [
    {
      name: 'Cobrança Start',
      target: 'Autônomos e Pequenos Negócios',
      badge: 'ATÉ 50 COBRANÇAS',
      badgeColor: '#38BDF8',
      popular: false,
      tagline: 'Ideal para autônomos e pequenos negócios em início de automação financeira.',
      priceMonthly: '49,90',
      priceYearly: '39,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 479,00/ano)',
      yearlySavings: 'Economize R$ 119,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=cobranca&plano=cobranca-start&trial=true',
      features: [
        'Até 50 cobranças ativas por mês',
        'Régua inteligente no WhatsApp (antes, no dia e após vencimento)',
        'Pix Copia e Cola instantâneo integrado ao Asaas',
        'Taxa fixa imbatível de R$ 1,99 por Pix recebido',
        'Painel em tempo real de status de pagamentos',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'Cobrança Pro',
      target: 'Empresas com Cobrança Recorrente',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Perfeito para empresas com volume consistente de recebimentos recorrentes.',
      priceMonthly: '89,90',
      priceYearly: '71,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 863,00/ano)',
      yearlySavings: 'Economize R$ 215,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=cobranca&plano=cobranca-pro&trial=true',
      features: [
        'Até 200 cobranças ativas por mês',
        'Régua ativa multicanal com inteligência preventiva',
        'Pix Copia e Cola + Boleto com taxa fixa de R$ 1,99',
        'Recuperação amigável de inadimplência no WhatsApp',
        'Relatórios financeiros e métricas de liquidação',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'Cobrança Escala',
      target: 'Alto Volume de Faturamento',
      badge: 'ALTA PERFORMANCE',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Para clínicas, escolas e empresas com centenas de recebimentos mensais.',
      priceMonthly: '149,90',
      priceYearly: '119,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 1.439,00/ano)',
      yearlySavings: 'Economize R$ 359,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=cobranca&plano=cobranca-escala&trial=true',
      features: [
        'Até 600 cobranças ativas por mês',
        'Automação completa via Webhooks e API',
        'Taxa fixa de R$ 1,99 por Pix recebido',
        'Relatórios executivos e auditoria de fluxo de caixa',
        'Suporte técnico prioritário',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
  ];

  const reputacaoPlans = [
    {
      name: 'Reputação Start',
      target: 'Profissionais e Pequenos Comércios',
      badge: 'ATÉ 60 ENVIOS',
      badgeColor: '#38BDF8',
      popular: false,
      tagline: 'Ideal para pequenos comércios e profissionais individuais iniciarem no Google Maps.',
      priceMonthly: '49,90',
      priceYearly: '39,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 479,00/ano)',
      yearlySavings: 'Economize R$ 119,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=reputacao&plano=reputacao-start&trial=true',
      features: [
        'Até 60 solicitações de avaliação por mês',
        'Filtro protetor de satisfação (NPS 1 a 5 estrelas)',
        'Redirecionamento automático com 1 clique para Google Maps',
        'Canal sigiloso de tratamento interno para notas 1 a 3',
        'Disparo no WhatsApp pós-atendimento',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'Reputação Pro',
      target: 'Clínicas, Salões e Restaurantes',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Perfeito para clínicas, salões e negócios com fluxo ativo diário de clientes.',
      priceMonthly: '89,90',
      priceYearly: '71,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 863,00/ano)',
      yearlySavings: 'Economize R$ 215,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=reputacao&plano=reputacao-pro&trial=true',
      features: [
        'Até 250 solicitações de avaliação por mês',
        'Filtro inteligente protetor de satisfação',
        'Respostas humanizadas geradas por IA no Google Meu Negócio',
        'Otimização do ranking de SEO Local no Google Maps',
        'Relatórios detalhados de satisfação do cliente',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'Reputação Escala',
      target: 'Redes e Franquias Multiunidades',
      badge: 'MÁXIMO ALCANCE',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Para redes com múltiplas filiais e alto fluxo que buscam dominar o Google da região.',
      priceMonthly: '149,90',
      priceYearly: '119,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 1.439,00/ano)',
      yearlySavings: 'Economize R$ 359,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=reputacao&plano=reputacao-escala&trial=true',
      features: [
        'Até 750 solicitações de avaliação por mês',
        'Automação completa via Webhooks pós-atendimento',
        'Múltiplas fichas do Google Maps conectadas',
        'Respostas automáticas com IA para 100% dos reviews',
        'Suporte prioritário e onboarding com especialista',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
  ];

  const gedPlans = [
    {
      name: 'GED Start',
      target: 'Autônomos e Pequenos Escritórios',
      badge: '20 GB EM NUVEM',
      badgeColor: '#38BDF8',
      popular: false,
      tagline: 'Ideal para pequenas empresas que desejam eliminar papéis e controlar prazos.',
      priceMonthly: '49,90',
      priceYearly: '39,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 479,00/ano)',
      yearlySavings: 'Economize R$ 119,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=ged&plano=ged-start&trial=true',
      features: [
        'Até 20 GB de armazenamento seguro em nuvem isolada',
        'Organização inteligente de contratos e certidões',
        'Busca rápida por palavras-chave e metadados',
        'Acesso seguro via celular, tablet ou desktop',
        'Backup automático diário criptografado',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'GED Pro',
      target: 'Escritórios, Clínicas e Imobiliárias',
      badge: 'MAIS ESCOLHIDO',
      badgeColor: '#00F5D4',
      popular: true,
      tagline: 'Para escritórios e clínicas com fluxo diário de documentos, contratos e prazos.',
      priceMonthly: '89,90',
      priceYearly: '71,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 863,00/ano)',
      yearlySavings: 'Economize R$ 215,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=ged&plano=ged-pro&trial=true',
      features: [
        'Até 100 GB de armazenamento seguro criptografado',
        'Leitura OCR e extração inteligente de dados com IA',
        'Alertas automáticos de vencimento via WhatsApp',
        'Envio e assinatura digital de documentos em 1 clique',
        'Controle de permissões por usuário e equipe',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
    {
      name: 'GED Escala',
      target: 'Contabilidades e Grandes Empresas',
      badge: 'ALTO VOLUME',
      badgeColor: '#8B5CF6',
      popular: false,
      tagline: 'Para empresas de alto volume, contabilidades e redes que exigem máxima capacidade.',
      priceMonthly: '149,90',
      priceYearly: '119,90',
      periodMonthly: '/mês no plano mensal',
      periodYearly: '/mês no plano anual (R$ 1.439,00/ano)',
      yearlySavings: 'Economize R$ 359,80 no plano anual',
      checkoutUrl: 'https://hub.agillex.com.br/checkout?modulo=ged&plano=ged-escala&trial=true',
      features: [
        'Até 300 GB de armazenamento seguro criptografado',
        'Processamento em lote de centenas de PDFs com IA',
        'Alertas corporativos multicanal (WhatsApp e E-mail)',
        'Integração via API com sistemas de gestão e ERPs',
        'Suporte prioritário e migração assistida de arquivos',
        '14 dias de teste grátis — sem fidelidade',
      ],
      cta: 'Começar Teste Grátis',
    },
  ];

  const currentPlans =
    activeCategory === 'combo'
      ? comboPlans
      : activeCategory === 'destrava'
      ? destravaPlans
      : activeCategory === 'agenda'
      ? agendaPlans
      : activeCategory === 'atende'
      ? atendePlans
      : activeCategory === 'cobranca'
      ? cobrancaPlans
      : activeCategory === 'reputacao'
      ? reputacaoPlans
      : gedPlans;

  return (
    <section
      id="planos"
      className="site-section-light"
      style={{
        padding: 'clamp(50px, 7vw, 90px) 24px',
        position: 'relative',
        backgroundColor: '#FFFFFF',
        color: '#0A1F44',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <ScrollReveal direction="down" distance={40}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '30px',
                backgroundColor: '#EFF6FF',
                border: '1px solid #BFDBFE',
                color: '#1D4ED8',
                fontSize: '0.8rem',
                fontWeight: 700,
                marginBottom: '14px',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              <span>Tabela Oficial de Preços AllLogic Online</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2.1rem, 4vw, 3.2rem)',
                fontWeight: 900,
                letterSpacing: '-0.02em',
                marginBottom: '16px',
                color: '#0A1F44',
              }}
            >
              Planos Oficiais.{' '}
              <span style={{ color: '#1F6FFF' }}>Sem pegadinhas ou custos ocultos.</span>
            </h2>
            <p
              style={{
                color: '#4A5568',
                fontSize: '1.1rem',
                maxWidth: '750px',
                margin: '0 auto 28px',
                lineHeight: 1.6,
              }}
            >
              Acesso a 100% dos recursos em todos os planos. Escolha contratar o módulo avulso ou a
              solução completa no Combo Agillex Hub.
            </p>

            {/* SELETOR DE CATEGORIA DE PRODUTO */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '20px',
              }}
            >
              <button
                onClick={() => setActiveCategory('combo')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '12px',
                  backgroundColor:
                    activeCategory === 'combo' ? '#EFF6FF' : '#F8FAFC',
                  border:
                    activeCategory === 'combo' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                  color: activeCategory === 'combo' ? '#1D4ED8' : '#475569',
                  fontWeight: activeCategory === 'combo' ? 700 : 500,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <LayoutDashboard size={16} color={activeCategory === 'combo' ? '#1F6FFF' : '#64748B'} />
                Combo Agillex Hub
              </button>

              <button
                onClick={() => setActiveCategory('destrava')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '12px',
                  backgroundColor:
                    activeCategory === 'destrava' ? '#EFF6FF' : '#F8FAFC',
                  border:
                    activeCategory === 'destrava' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                  color: activeCategory === 'destrava' ? '#1D4ED8' : '#475569',
                  fontWeight: activeCategory === 'destrava' ? 700 : 500,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <Sparkles size={16} color={activeCategory === 'destrava' ? '#1F6FFF' : '#64748B'} />
                Combo Agillex Destrava
              </button>

              <button
                onClick={() => setActiveCategory('agenda')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '12px',
                  backgroundColor:
                    activeCategory === 'agenda' ? '#EFF6FF' : '#F8FAFC',
                  border:
                    activeCategory === 'agenda' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                  color: activeCategory === 'agenda' ? '#1D4ED8' : '#475569',
                  fontWeight: activeCategory === 'agenda' ? 700 : 500,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                <Calendar size={16} color={activeCategory === 'agenda' ? '#1F6FFF' : '#64748B'} />
                Agillex Agenda
              </button>

            <button
              onClick={() => setActiveCategory('atende')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                backgroundColor:
                  activeCategory === 'atende' ? '#EFF6FF' : '#F8FAFC',
                border:
                  activeCategory === 'atende' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                color: activeCategory === 'atende' ? '#1D4ED8' : '#475569',
                fontWeight: activeCategory === 'atende' ? 700 : 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <Bot size={16} color={activeCategory === 'atende' ? '#1F6FFF' : '#64748B'} />
              Agilex Atende
            </button>

            <button
              onClick={() => setActiveCategory('cobranca')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                backgroundColor:
                  activeCategory === 'cobranca' ? '#EFF6FF' : '#F8FAFC',
                border:
                  activeCategory === 'cobranca' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                color: activeCategory === 'cobranca' ? '#1D4ED8' : '#475569',
                fontWeight: activeCategory === 'cobranca' ? 700 : 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <CreditCard size={16} color={activeCategory === 'cobranca' ? '#1F6FFF' : '#64748B'} />
              Agillex Cobrança
            </button>

            <button
              onClick={() => setActiveCategory('reputacao')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                backgroundColor:
                  activeCategory === 'reputacao' ? '#EFF6FF' : '#F8FAFC',
                border:
                  activeCategory === 'reputacao' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                color: activeCategory === 'reputacao' ? '#1D4ED8' : '#475569',
                fontWeight: activeCategory === 'reputacao' ? 700 : 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <Star size={16} color={activeCategory === 'reputacao' ? '#1F6FFF' : '#64748B'} />
              Agillex Reputação
            </button>

            <button
              onClick={() => setActiveCategory('ged')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '12px',
                backgroundColor:
                  activeCategory === 'ged' ? '#EFF6FF' : '#F8FAFC',
                border:
                  activeCategory === 'ged' ? '2px solid #1F6FFF' : '1px solid #CBD5E1',
                color: activeCategory === 'ged' ? '#1D4ED8' : '#475569',
                fontWeight: activeCategory === 'ged' ? 700 : 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <FileText size={16} color={activeCategory === 'ged' ? '#1F6FFF' : '#64748B'} />
              Agillex GED
            </button>
          </div>

          {/* TOGGLE MENSAL / ANUAL */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '4px',
              backgroundColor: '#F1F5F9',
              border: '1px solid #CBD5E1',
              borderRadius: '999px',
            }}
          >
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '8px 20px',
                borderRadius: '999px',
                fontSize: '0.875rem',
                fontWeight: 600,
                backgroundColor: billingCycle === 'monthly' ? '#2563EB' : 'transparent',
                color: billingCycle === 'monthly' ? '#FFFFFF' : '#475569',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              Mensal
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                padding: '8px 20px',
                borderRadius: '999px',
                fontSize: '0.875rem',
                fontWeight: 600,
                backgroundColor: billingCycle === 'yearly' ? '#2563EB' : 'transparent',
                color: billingCycle === 'yearly' ? '#FFFFFF' : '#475569',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s',
              }}
            >
              <span>Anual</span>
              <span
                style={{
                  fontSize: '0.7rem',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  backgroundColor: billingCycle === 'yearly' ? '#FFFFFF' : '#EFF6FF',
                  color: billingCycle === 'yearly' ? '#1D4ED8' : '#1D4ED8',
                  fontWeight: 700,
                }}
              >
                20% OFF
              </span>
            </button>
          </div>
        </div>
      </ScrollReveal>

        {/* GRID DE PLANOS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              currentPlans.length === 2
                ? 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))'
                : 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
            gap: '24px',
            alignItems: 'stretch',
          }}
        >
          {currentPlans.map((plan, idx) => {
            const isCustom = plan.priceMonthly === 'Sob Consulta';
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
            const period =
              billingCycle === 'monthly' ? plan.periodMonthly : plan.periodYearly;

            return (
              <ScrollReveal
                key={idx}
                direction={idx === 0 ? 'left' : idx === 1 ? 'zoom' : 'right'}
                distance={60}
                delay={idx * 120}
                style={{ display: 'flex', height: '100%' }}
              >
                <div
                  className={`shine-hover card-hover-kinetic ${plan.popular ? 'border-beam-active' : ''}`}
                  style={{
                    width: '100%',
                    padding: '36px 30px',
                    borderRadius: '20px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    border: plan.popular
                      ? '2px solid #1F6FFF'
                      : '1px solid #CBD5E1',
                    background: '#FFFFFF',
                    boxShadow: plan.popular
                      ? '0 10px 30px rgba(31, 111, 255, 0.15)'
                      : '0 4px 15px rgba(15, 23, 42, 0.05)',
                  }}
                >
                  {plan.badge && (
                    <div
                      className={plan.popular ? 'neon-pulse' : ''}
                      style={{
                        position: 'absolute',
                        top: '-13px',
                        left: '50%',
                      transform: 'translateX(-50%)',
                      background: plan.popular
                        ? 'linear-gradient(135deg, #1F6FFF, #00C49F)'
                        : 'linear-gradient(135deg, #475569, #0F172A)',
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '4px 14px',
                      borderRadius: '999px',
                      boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                    }}
                  >
                    {plan.badge}
                  </div>
                )}

                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', marginBottom: '4px' }}>
                    {plan.name}
                  </h3>
                  <div style={{ fontSize: '0.82rem', color: '#1F6FFF', fontWeight: 700, marginBottom: '10px' }}>
                    {plan.target}
                  </div>
                  <p style={{ color: '#475569', fontSize: '0.88rem', lineHeight: 1.5, minHeight: '42px' }}>
                    {plan.tagline}
                  </p>
                </div>

                {/* ÁREA DE PREÇO */}
                <div
                  style={{
                    padding: '20px',
                    borderRadius: '14px',
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    marginBottom: '24px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                    {!isCustom && (
                      <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#64748B' }}>
                        R$
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: isCustom ? '2rem' : '2.75rem',
                        fontWeight: 900,
                        color: '#0F172A',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {price}
                    </span>
                    {!isCustom && (
                      <span style={{ fontSize: '0.82rem', color: '#64748B' }}>
                        {billingCycle === 'monthly' ? '/mês' : '/mês no anual'}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '6px' }}>
                    {billingCycle === 'yearly' ? plan.yearlySavings : plan.periodMonthly}
                  </div>
                </div>

                {/* BOTÃO CTA */}
                {(() => {
                  const trial = parseTrialUrl(plan.checkoutUrl);
                  const ctaContent = (
                    <>
                      <span>{plan.cta}</span>
                      <ArrowRight size={16} />
                    </>
                  );
                  // Planos com teste grátis abrem o cadastro; os demais seguem para o contato comercial
                  return trial ? (
                    <button
                      type="button"
                      onClick={() => onOpenTrial(trial.product, trial.plan)}
                      className={plan.popular ? 'cyber-button-primary' : 'cyber-button-secondary'}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '14px 20px',
                        borderRadius: '12px',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        textDecoration: 'none',
                        width: '100%',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        marginBottom: '26px',
                        transition: 'all 0.2s',
                      }}
                    >
                      {ctaContent}
                    </button>
                  ) : (
                    <a
                      href={plan.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={plan.popular ? 'cyber-button-primary' : 'cyber-button-secondary'}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '14px 20px',
                        borderRadius: '12px',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        textDecoration: 'none',
                        marginBottom: '26px',
                        transition: 'all 0.2s',
                      }}
                    >
                      {ctaContent}
                    </a>
                  );
                })()}

                {/* LISTA DE BENEFÍCIOS */}
                <div style={{ marginTop: 'auto' }}>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: '#64748B',
                      marginBottom: '14px',
                    }}
                  >
                    O que está incluso:
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '11px' }}>
                    {plan.features.map((feat, fIdx) => (
                      <li
                        key={fIdx}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          fontSize: '0.85rem',
                          color: '#334155',
                          lineHeight: 1.45,
                        }}
                      >
                        <Check
                          size={16}
                          color={plan.popular ? '#1F6FFF' : '#059669'}
                          style={{ flexShrink: 0, marginTop: '2px' }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
            );
          })}
        </div>

        {/* NOTA DE CONFIANÇA (SUBINDO SUAVEMENTE) */}
        <ScrollReveal direction="up" distance={40} delay={150}>
          <div
            className="shine-hover card-hover-kinetic"
            style={{
              marginTop: '48px',
              padding: '24px',
              borderRadius: '16px',
              backgroundColor: '#F8FAFC',
              border: '1px solid #CBD5E1',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <ShieldCheck size={28} color="#1F6FFF" />
              <div>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.95rem' }}>
                  Garantia de 14 Dias de Teste Grátis
                </div>
                <div style={{ fontSize: '0.82rem', color: '#64748B' }}>
                  Sem fidelidade, sem pegadinhas e com cancelamento em 1 clique a qualquer momento.
                </div>
              </div>
            </div>
            <button
              onClick={() => onOpenTrial()}
              className="cyber-button-secondary shine-hover"
              style={{
                padding: '10px 22px',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              Ativar Demonstração Imediata
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
