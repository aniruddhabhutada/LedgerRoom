import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Calendar, Zap, Users, Lock, LogOut, Quote } from 'lucide-react';
import { Layout } from '../components/Layout';
import { getUser, getSessions, clearUser } from '../services/storage';
import { User, StudySession } from '../types';
import { CA_LEVELS, DISCIPLINE_QUOTES } from '../constants';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [sessions, setSessions] = useState<StudySession[]>([]);

  // Memoize random quote
  const dashboardQuote = useMemo(() => {
    return DISCIPLINE_QUOTES[Math.floor(Math.random() * DISCIPLINE_QUOTES.length)];
  }, []);

  useEffect(() => {
    const userData = getUser();
    if (!userData) {
      navigate('/auth');
      return;
    }
    setUser(userData);
    setSessions(getSessions());
  }, [navigate]);

  const handleLogout = () => {
    if(window.confirm("Are you sure you want to log out?")) {
        clearUser();
        navigate('/');
    }
  };

  if (!user) return null;

  // Process data for charts
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });

  const chartData = last7Days.map(dateStr => {
    const daySessions = sessions.filter(s => s.date.startsWith(dateStr));
    const totalMin = daySessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);
    return {
      day: new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' }),
      minutes: totalMin,
    };
  });

  const maxMinutes = Math.max(...chartData.map(d => d.minutes), 60); // Default scale to 60m minimum

  const levelLabel = CA_LEVELS.find(l => l.id === user.level)?.label;
  const longestSession = sessions.length > 0 
    ? Math.max(...sessions.map(s => s.durationMinutes)) 
    : 0;

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full animate-fade-in">
        
        {/* Dashboard Quote Banner */}
        <div className="mb-8 p-4 bg-gradient-to-r from-ledger-surface to-ledger-bg border-l-4 border-ledger-accent rounded-r-lg flex items-center gap-4">
          <Quote className="w-5 h-5 text-ledger-muted flex-shrink-0" />
          <p className="text-sm sm:text-base text-white font-medium italic">
            {dashboardQuote}
          </p>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Welcome back, {user.firstName}</h1>
            <p className="text-ledger-muted text-sm mt-1 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-ledger-border text-xs uppercase tracking-wider">{levelLabel}</span>
              <span>Student ID: #{user.id.slice(-4)}</span>
            </p>
          </div>
          <button onClick={handleLogout} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
            <LogOut className="w-3 h-3" /> Sign Out
          </button>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div 
            onClick={() => navigate('/room/public')}
            className="group cursor-pointer bg-gradient-to-br from-ledger-surface to-ledger-bg border border-ledger-border hover:border-ledger-accent p-6 rounded-xl transition-all shadow-lg"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-ledger-bg rounded-lg group-hover:bg-ledger-accent/20 transition-colors">
                <Users className="w-6 h-6 text-ledger-accent" />
              </div>
              <span className="text-xs font-mono text-ledger-muted">AUTO-ASSIGN</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Join Public Hall</h3>
            <p className="text-ledger-muted text-sm">Sit with 5 other random {levelLabel} aspirants. Silent. Camera on.</p>
          </div>

          <div 
            onClick={() => navigate('/room/private')}
            className="group cursor-pointer bg-gradient-to-br from-ledger-surface to-ledger-bg border border-ledger-border hover:border-indigo-500/50 p-6 rounded-xl transition-all shadow-lg"
          >
             <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-ledger-bg rounded-lg group-hover:bg-indigo-500/20 transition-colors">
                <Lock className="w-6 h-6 text-indigo-400" />
              </div>
              <span className="text-xs font-mono text-ledger-muted">INVITE ONLY</span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Private Room</h3>
            <p className="text-ledger-muted text-sm">Create a code or join friends. Strict accountability rules apply.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Hours', value: (user.totalStudyMinutes / 60).toFixed(1), icon: Clock },
            { label: 'Day Streak', value: user.streak, icon: Zap },
            { label: 'Sessions', value: sessions.length, icon: Calendar },
            { label: 'Longest Sit', value: `${longestSession}m`, icon: Lock },
          ].map((stat, idx) => (
            <div key={idx} className="bg-ledger-surface border border-ledger-border p-4 rounded-lg">
              <div className="flex items-center gap-3 mb-2">
                <stat.icon className="w-4 h-4 text-ledger-muted" />
                <span className="text-xs text-ledger-muted uppercase tracking-wider">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* CSS-only Chart */}
        <div className="bg-ledger-surface border border-ledger-border p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-6">Last 7 Days (Minutes)</h3>
          <div className="h-64 w-full flex items-end justify-between gap-2 sm:gap-4">
            {chartData.map((data, idx) => {
              const heightPercent = Math.max(5, (data.minutes / maxMinutes) * 100);
              return (
                <div key={idx} className="flex flex-col items-center flex-1 h-full justify-end group">
                   <div className="relative w-full max-w-[50px] flex flex-col justify-end h-[90%]">
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-ledger-bg border border-ledger-border text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10">
                        {data.minutes} mins
                      </div>
                      {/* Bar */}
                      <div 
                        className={`w-full rounded-t-sm transition-all duration-500 ${data.minutes > 0 ? 'bg-ledger-accent group-hover:bg-ledger-accentHover' : 'bg-ledger-border/30'}`}
                        style={{ height: `${heightPercent}%` }}
                      ></div>
                   </div>
                   {/* Label */}
                   <span className="text-[10px] sm:text-xs text-ledger-muted mt-2 font-medium">{data.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};