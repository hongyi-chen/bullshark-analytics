'use client';

import { useAtomValue } from 'jotai';
import { activeTabState } from '@/lib/state/atoms';
import ErrorBoundary from './ErrorBoundary';
import { ReactNode } from 'react';

interface MainContentErrorBoundaryProps {
  children: ReactNode;
}

export default function MainContentErrorBoundary({ children }: MainContentErrorBoundaryProps) {
  const activeTab = useAtomValue(activeTabState);

  return (
    <ErrorBoundary key={activeTab}>
      {children}
    </ErrorBoundary>
  );
}
