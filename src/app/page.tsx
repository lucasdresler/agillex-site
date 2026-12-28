'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductsOverviewTable from '@/components/ProductsOverviewTable';
import TransformationSection from '@/components/TransformationSection';
import ProductNavigator from '@/components/ProductNavigator';
import RoiCalculator from '@/components/RoiCalculator';
import PricingSection from '@/components/PricingSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import TrialModal from '@/components/TrialModal';
import BackToTop from '@/components/BackToTop';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import CookieConsent from '@/components/CookieConsent';
import type { TrialProductId } from '@/content/trialPlans';

export default function Home() {
  const [trialOpen, setTrialOpen] = useState(false);
  const [activeProductTab, setActiveProductTab] = useState<
    'atende' | 'hub' | 'destrava' | 'agenda' | 'cobranca' | 'reputacao' | 'ged'
  >('agenda');

  const [trialSelection, setTrialSelection] = useState<{ product?: TrialProductId; plan?: string }>({});

  const validProducts = ['atende', 'hub', 'destrava', 'agenda', 'cobranca', 'reputacao', 'ged'] as const;
  type ProductTabId = (typeof validProducts)[number];

  // Rola deterministicamente com offset exato para a seção de demonstração do produto
  const scrollToProdutos = (behavior: ScrollBehavior = 'smooth') => {
    if (typeof window === 'undefined') return;
    const el = document.getElementById('produtos');
    if (el) {
      const navOffset = 90;
      const elementRect = el.getBoundingClientRect();
      const absoluteTop = window.pageYOffset + elementRect.top;
      const targetScroll = Math.max(0, absoluteTop - navOffset);
      window.scrollTo({
        top: targetScroll,
        behavior,
      });
    }
  };

  // Sincronização inteligente com Hash (#hub, #atende, #agenda, etc.) e Query Params (?produto=hub)
  useEffect(() => {
    // Impede que o navegador force o scroll para o topo durante a hidratação do Next.js
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const handleUrlHashOrQuery = () => {
      if (typeof window === 'undefined') return;

      const rawHash = window.location.hash.replace('#', '').toLowerCase().trim();
      const params = new URLSearchParams(window.location.search);
      const queryProduct = (params.get('produto') || params.get('product') || params.get('modulo'))?.toLowerCase().trim();

      const target = (validProducts.includes(queryProduct as ProductTabId)
        ? queryProduct
        : validProducts.includes(rawHash as ProductTabId)
        ? rawHash
        : null) as ProductTabId | null;

      if (target) {
        setActiveProductTab(target);
        // Disparos progressivos para garantir posicionamento mesmo com carregamento de fontes/imagens da Hero
        setTimeout(() => scrollToProdutos('smooth'), 80);
        setTimeout(() => scrollToProdutos('smooth'), 300);
        setTimeout(() => scrollToProdutos('smooth'), 650);
      }
    };

    handleUrlHashOrQuery();
    window.addEventListener('hashchange', handleUrlHashOrQuery);
    return () => window.removeEventListener('hashchange', handleUrlHashOrQuery);
  }, []);

  // Abre o cadastro de teste grátis, opcionalmente já com produto/plano escolhidos
  const handleOpenTrial = (product?: TrialProductId, plan?: string) => {
    setTrialSelection({ product, plan });
    setTrialOpen(true);
  };

  const handleOpenGenericTrial = () => handleOpenTrial();

  const handleCloseTrial = () => {
    setTrialOpen(false);
  };

  const handleExploreProducts = () => {
    const el = document.getElementById('tabela-produtos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProduct = (
    productId: 'atende' | 'hub' | 'destrava' | 'agenda' | 'cobranca' | 'reputacao' | 'ged'
  ) => {
    setActiveProductTab(productId);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/#${productId}`);
    }
    scrollToProdutos('smooth');
  };

  return (
    <main style={{ minHeight: '100vh', backgroundColor: '#060B18', color: '#fff', position: 'relative' }}>
      <Navbar onOpenTrial={handleOpenGenericTrial} onSelectProduct={handleSelectProduct} />
      <Hero onOpenTrial={handleOpenGenericTrial} onExploreProducts={handleExploreProducts} />
      <ProductsOverviewTable
        onSelectProduct={handleSelectProduct}
        onOpenTrial={handleOpenGenericTrial}
      />
      <TransformationSection
        onOpenTrial={handleOpenGenericTrial}
        onSelectProduct={handleSelectProduct}
      />
      <ProductNavigator
        activeTab={activeProductTab}
        onTabChange={setActiveProductTab}
        onOpenTrial={() => handleOpenTrial(activeProductTab)}
      />
      <RoiCalculator onOpenTrial={handleOpenGenericTrial} />
      <PricingSection onOpenTrial={handleOpenTrial} />
      <FaqSection />
      <Footer onSelectProduct={handleSelectProduct} />
      <BackToTop />
      <FloatingWhatsApp />
      <CookieConsent />
      <TrialModal
        isOpen={trialOpen}
        onClose={handleCloseTrial}
        initialProduct={trialSelection.product}
        initialPlan={trialSelection.plan}
      />
    </main>
  );
}
