import React from 'react';
import { BookOpen } from 'lucide-react';
import { APP_NAME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, showNav = true }) => {
  return (
    <div className="min-h-screen bg-ledger-bg text-ledger-text font-sans flex flex-col">
      {showNav && (
        <header className="border-b border-ledger-border bg-ledger-bg/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-ledger-surface rounded-lg border border-ledger-border">
                 <BookOpen className="w-5 h-5 text-ledger-accent" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-white">{APP_NAME}</span>
            </div>
            {/* Minimal nav, potentially profile icon or settings later */}
          </div>
        </header>
      )}
      <main className="flex-grow flex flex-col">
        {children}
      </main>
    </div>
  );
};
