import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Layout } from '../components/Layout';
import { CA_LEVELS, APP_NAME } from '../constants';
import { saveUser } from '../services/storage';
import { CALevel, User } from '../types';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState<CALevel | null>(null);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (firstName && email) setStep(2);
  };

  const handleFinalSubmit = () => {
    if (!firstName || !email || !level) return;

    const newUser: User = {
      id: Date.now().toString(),
      firstName,
      email,
      level,
      streak: 0,
      totalStudyMinutes: 0,
      joinDate: new Date().toISOString()
    };

    saveUser(newUser);
    navigate('/dashboard');
  };

  return (
    <Layout showNav={false}>
      <div className="min-h-screen flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-ledger-surface border border-ledger-border p-8 rounded-2xl shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {step === 1 ? `Join ${APP_NAME}` : 'Select Your Level'}
            </h2>
            <p className="text-ledger-muted text-sm">
              {step === 1 
                ? 'Enter your details to create your study profile.' 
                : 'This determines your study rooms and peer group.'}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={handleDetailsSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-ledger-muted uppercase mb-1">First Name</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-ledger-bg border border-ledger-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-ledger-accent transition-colors"
                  placeholder="e.g. Rahul"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ledger-muted uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-ledger-bg border border-ledger-border rounded-lg px-4 py-3 text-white focus:outline-none focus:border-ledger-accent transition-colors"
                  placeholder="name@example.com"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-ledger-accent hover:bg-ledger-accentHover text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 mt-6 transition-colors"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="space-y-3">
              {CA_LEVELS.map((caLevel) => (
                <button
                  key={caLevel.id}
                  onClick={() => setLevel(caLevel.id)}
                  className={`w-full p-4 rounded-lg border flex items-center justify-between group transition-all ${
                    level === caLevel.id 
                      ? 'bg-ledger-accent/10 border-ledger-accent' 
                      : 'bg-ledger-bg border-ledger-border hover:border-ledger-muted'
                  }`}
                >
                  <span className={`font-medium ${level === caLevel.id ? 'text-white' : 'text-ledger-muted group-hover:text-white'}`}>
                    {caLevel.label}
                  </span>
                  {level === caLevel.id && <CheckCircle2 className="w-5 h-5 text-ledger-accent" />}
                </button>
              ))}
              
              <button
                onClick={handleFinalSubmit}
                disabled={!level}
                className={`w-full mt-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                  level 
                    ? 'bg-ledger-accent hover:bg-ledger-accentHover text-white' 
                    : 'bg-ledger-border text-ledger-muted cursor-not-allowed'
                }`}
              >
                Enter Library
              </button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
