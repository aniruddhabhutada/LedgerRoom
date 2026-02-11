import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Clock, Users, Video, Quote } from 'lucide-react';
import { Layout } from '../components/Layout';
import { DISCIPLINE_QUOTES } from '../constants';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  // Memoize random quote so it doesn't change on re-renders, acts as "daily/refresh" quote
  const dailyQuote = useMemo(() => {
    return DISCIPLINE_QUOTES[Math.floor(Math.random() * DISCIPLINE_QUOTES.length)];
  }, []);

  return (
    <Layout showNav={true}>
      <div className="flex-grow flex flex-col">
        {/* Hero Section */}
        <section className="relative flex flex-col justify-center items-center py-20 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-b from-ledger-bg to-ledger-surface overflow-hidden">
          <div className="max-w-3xl space-y-8 relative z-10">
            <div className="animate-slide-up inline-flex items-center px-3 py-1 rounded-full border border-ledger-border bg-ledger-surface/50 text-ledger-muted text-xs uppercase tracking-widest font-semibold">
              <span className="w-2 h-2 rounded-full bg-ledger-accent mr-2"></span>
              For CA Aspirants Only
            </div>
            
            <h1 className="animate-slide-up delay-100 text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
              LedgerRoom
            </h1>
            <p className="animate-slide-up delay-200 text-xl sm:text-2xl text-ledger-muted font-light">
              A Silent Study Hall. <br className="hidden sm:block" />
              <span className="text-white font-normal">Discipline over motivation.</span>
            </p>
            
            <p className="animate-slide-up delay-300 text-base text-ledger-muted max-w-lg mx-auto">
              Study together on camera. No mic. No chat. No distractions. 
              Just pure focus for your CA exams.
            </p>

            {/* Daily Discipline Quote Card */}
            <div className="animate-slide-up delay-500 my-8 flex justify-center w-full">
              <div className="max-w-xl w-full bg-ledger-bg/50 border border-ledger-border p-6 rounded-lg relative">
                <Quote className="absolute top-4 left-4 w-6 h-6 text-ledger-accent/20" />
                <p className="text-lg text-white font-medium italic font-serif tracking-wide pt-2">
                  "{dailyQuote}"
                </p>
                <div className="mt-4 flex justify-center">
                   <div className="h-0.5 w-12 bg-ledger-accent/50 rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="animate-slide-up delay-700 flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <button 
                onClick={() => navigate('/auth')}
                className="px-8 py-3 bg-ledger-accent hover:bg-ledger-accentHover text-white rounded-lg font-semibold transition-all duration-200 shadow-lg shadow-teal-900/20"
              >
                Start Studying
              </button>
              <button 
                className="px-8 py-3 bg-ledger-surface hover:bg-ledger-border border border-ledger-border text-ledger-text rounded-lg font-medium transition-all duration-200"
              >
                How It Works
              </button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-ledger-bg">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  icon: Video, 
                  title: "Camera On", 
                  desc: "Accountability through presence. If you leave, you lose your seat." 
                },
                { 
                  icon: Users, 
                  title: "Silent Hall", 
                  desc: "Microphones permanently disabled. Zero social interaction." 
                },
                { 
                  icon: Clock, 
                  title: "Track Hours", 
                  desc: "Log every minute of deep work. Visualize your consistency." 
                },
                { 
                  icon: ShieldCheck, 
                  title: "CA Exclusive", 
                  desc: "A focused environment built specifically for the CA journey." 
                }
              ].map((feature, idx) => (
                <div 
                  key={idx} 
                  className="p-6 bg-ledger-surface border border-ledger-border rounded-xl animate-fade-in"
                  style={{ animationDelay: `${(idx + 1) * 0.2}s` }}
                >
                  <feature.icon className="w-8 h-8 text-ledger-accent mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-ledger-muted text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};