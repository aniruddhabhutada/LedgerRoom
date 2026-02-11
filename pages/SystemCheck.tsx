import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout';
import { CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { getUser } from '../services/storage';

interface CheckItem {
  id: string;
  category: string;
  label: string;
  status: 'pending' | 'pass' | 'fail' | 'manual';
  message?: string;
}

export const SystemCheck: React.FC = () => {
  const [items, setItems] = useState<CheckItem[]>([
    { id: '1', category: 'Authentication', label: 'User Logged In', status: 'pending' },
    { id: '2', category: 'Storage', label: 'Local Storage Available', status: 'pending' },
    { id: '3', category: 'Video', label: 'Camera Permission', status: 'manual' },
    { id: '4', category: 'Video', label: 'Microphone Disabled', status: 'manual' },
    { id: '5', category: 'Room', label: 'Max Participants (6)', status: 'manual' },
    { id: '6', category: 'PWA', label: 'Service Worker Active', status: 'pending' },
    { id: '7', category: 'PWA', label: 'Dark Mode Applied', status: 'pending' },
  ]);

  const runChecks = () => {
    setItems(prev => prev.map(item => {
      if (item.id === '1') {
        return { ...item, status: getUser() ? 'pass' : 'fail', message: getUser() ? 'Found user data' : 'No user found' };
      }
      if (item.id === '2') {
        try {
          localStorage.setItem('test', 'test');
          localStorage.removeItem('test');
          return { ...item, status: 'pass' };
        } catch {
          return { ...item, status: 'fail' };
        }
      }
      if (item.id === '6') {
        return { ...item, status: 'serviceWorker' in navigator ? 'pass' : 'fail', message: 'serviceWorker' in navigator ? 'Supported' : 'Not Supported' };
      }
      if (item.id === '7') {
        return { ...item, status: document.documentElement.classList.contains('dark') ? 'pass' : 'fail' };
      }
      return item;
    }));
  };

  useEffect(() => {
    runChecks();
  }, []);

  const toggleStatus = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'pass' ? 'fail' : 'pass';
        return { ...item, status: nextStatus };
      }
      return item;
    }));
  };

  const StatusIcon = ({ status }: { status: string }) => {
    switch(status) {
      case 'pass': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'fail': return <XCircle className="w-5 h-5 text-red-500" />;
      case 'manual': return <div className="px-2 py-0.5 rounded border border-ledger-border text-[10px] uppercase text-ledger-muted">Manual</div>;
      default: return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">System Feature Checklist</h1>
          <button onClick={runChecks} className="p-2 bg-ledger-surface border border-ledger-border rounded hover:bg-ledger-bg transition-colors">
            <RefreshCw className="w-4 h-4 text-white" />
          </button>
        </div>

        <div className="bg-ledger-surface border border-ledger-border rounded-xl overflow-hidden">
          {items.map((item, idx) => (
             <div 
               key={item.id} 
               onClick={() => toggleStatus(item.id)}
               className={`p-4 flex items-center justify-between border-b border-ledger-border last:border-0 cursor-pointer hover:bg-ledger-bg/50 transition-colors ${idx % 2 === 0 ? 'bg-ledger-surface' : 'bg-ledger-bg/20'}`}
             >
               <div>
                 <span className="text-xs text-ledger-muted uppercase tracking-wider block mb-1">{item.category}</span>
                 <span className="text-white font-medium">{item.label}</span>
                 {item.message && <span className="ml-3 text-sm text-ledger-muted">- {item.message}</span>}
               </div>
               <StatusIcon status={item.status} />
             </div>
          ))}
        </div>
        
        <p className="mt-8 text-center text-ledger-muted text-sm">
          Tap manual items to toggle Pass/Fail status.
        </p>
      </div>
    </Layout>
  );
};