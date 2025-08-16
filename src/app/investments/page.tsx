'use client';

import React from 'react';
import { InvestmentsTable } from '@/components/investments/investments-table';
import type { Investment } from '@/lib/types';
import { useIsMobile } from '@/hooks/use-mobile';
import { initialInvestments } from '@/lib/data';
import useLocalStorage from '@/hooks/use-local-storage';
import { LoadingSkeleton } from '@/components/layout/loading-skeleton';

export default function InvestmentsPage() {
  const [investments, setInvestments, isReady] = useLocalStorage<Investment[]>('investments', initialInvestments);
  const isMobile = useIsMobile();
  
  const handleAddInvestment = (investment: Omit<Investment, 'id' | 'currentValue'>) => {
    const newInvestment: Investment = {
      ...investment,
      id: crypto.randomUUID(),
      currentValue: investment.initialValue,
    };
    setInvestments([...investments, newInvestment]);
  };

  const handleDeleteInvestment = (id: string) => {
    setInvestments(investments.filter(inv => inv.id !== id));
  };

  if (!isReady) {
    return <LoadingSkeleton />;
  }
  
  return (
    <main className="min-h-screen w-full overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Investment Tracker</h1>
      <div className="w-full">
        <InvestmentsTable 
          investments={investments} 
          onAddInvestment={handleAddInvestment}
          onDeleteInvestment={handleDeleteInvestment}
          isMobile={isMobile}
        />
      </div>
    </main>
  );
}
