import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { VideoTile } from '../components/VideoTile';
import { getUser, saveSession } from '../services/storage';
import { User, RoomStatus } from '../types';
import { X, Clock, AlertTriangle, Play } from 'lucide-react';

const AUTO_EXIT_SECONDS = 30;

export const Room: React.FC = () => {
  const { type, roomId } = useParams(); // type: public | private
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<RoomStatus>(RoomStatus.CONNECTING);
  const [participants, setParticipants] = useState<string[]>([]);
  const [sessionMinutes, setSessionMinutes] = useState(0);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Discipline State
  const [showWarning, setShowWarning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(AUTO_EXIT_SECONDS);
  const originalTitle = useRef(document.title);

  // Initialize
  useEffect(() => {
    const userData = getUser();
    if (!userData) {
      navigate('/auth');
      return;
    }
    setUser(userData);

    // Mock connection delay
    setTimeout(() => {
        setStatus(RoomStatus.CONNECTED);
        // Mock participants
        setParticipants(['Anjali', 'Rohan', 'Priya', 'Vikram']); 
        startCamera();
    }, 4000); // Increased delay slightly to show quote

    return () => {
      stopCamera();
      document.title = originalTitle.current;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Timer Logic
  useEffect(() => {
    let interval: any;
    if (status === RoomStatus.CONNECTED && !isCameraOff && !showWarning) {
      interval = setInterval(() => {
        setSessionMinutes(prev => prev + 1);
      }, 60000); // Update every minute
    }
    return () => clearInterval(interval);
  }, [status, isCameraOff, showWarning]);

  const handleLeave = useCallback(() => {
    if (sessionMinutes > 0) {
      saveSession(sessionMinutes);
    }
    navigate('/dashboard');
  }, [sessionMinutes, navigate]);

  // Tab Visibility & Warning Logic
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setShowWarning(true);
      }
      // We do NOT automatically dismiss the warning when visible.
      // User must manually acknowledge.
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Countdown Effect
  useEffect(() => {
    let interval: any;
    
    if (showWarning) {
      interval = setInterval(() => {
        // Only count down if the tab is still hidden
        // If the user is back (visible), we pause the timer but keep the modal open
        if (document.hidden) {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              handleLeave();
              return 0;
            }
            const newValue = prev - 1;
            document.title = `⚠️ ${newValue}s - Focus Broken`;
            return newValue;
          });
        } else {
            document.title = "⚠️ Focus Broken - Resume?";
        }
      }, 1000);
    } else {
      setTimeLeft(AUTO_EXIT_SECONDS);
      document.title = originalTitle.current;
    }

    return () => clearInterval(interval);
  }, [showWarning, handleLeave]);

  const handleDismissWarning = () => {
    setShowWarning(false);
    setTimeLeft(AUTO_EXIT_SECONDS);
    document.title = originalTitle.current;
  };

  // Camera Utils
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCameraOff(false);
    } catch (err) {
      console.error("Camera access denied", err);
      setIsCameraOff(true);
      alert("Camera is required for LedgerRoom. Please enable it.");
      navigate('/dashboard');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  if (status === RoomStatus.CONNECTING) {
    return (
      <div className="min-h-screen bg-ledger-bg flex flex-col items-center justify-center text-center p-4">
        <div className="w-16 h-16 border-4 border-ledger-border border-t-ledger-accent rounded-full animate-spin mb-6"></div>
        <h2 className="text-xl font-medium text-white animate-fade-in">Preparing your study seat...</h2>
        <p className="text-ledger-muted mt-2 text-sm">Checking camera • Disabling microphone • Finding silence</p>
        
        <div className="mt-12 max-w-md animate-slide-up delay-500">
           <p className="text-white font-serif italic text-lg">"You are entering a silent study hall."</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col animate-fade-in">
      {/* Top Bar */}
      <div className="h-16 border-b border-ledger-border bg-ledger-bg px-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-ledger-accent">
            <Clock className="w-5 h-5" />
            <span className="text-xl font-mono font-bold tracking-widest">
              {String(Math.floor(sessionMinutes / 60)).padStart(2, '0')}:{String(sessionMinutes % 60).padStart(2, '0')}
            </span>
          </div>
          {showWarning && (
            <span className="flex items-center gap-1 text-yellow-500 text-xs font-bold px-2 py-1 bg-yellow-500/10 rounded">
              <AlertTriangle className="w-3 h-3" /> DISTRACTED
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-xs text-ledger-muted uppercase tracking-widest">
            {type === 'public' ? `Public Hall • ${user?.level}` : 'Private Room'}
          </div>
          <button 
            onClick={handleLeave}
            className="bg-red-900/50 hover:bg-red-900 text-red-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <X className="w-4 h-4" /> Leave
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-grow p-4 sm:p-6 overflow-y-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 max-w-[1800px] mx-auto">
          {/* My Tile */}
          <VideoTile 
            isLocal={true} 
            name={user?.firstName || "Me"} 
            videoRef={videoRef}
            isCameraOff={isCameraOff}
          />
          
          {/* Other Participants (Mocked) */}
          {participants.map((name, idx) => (
            <VideoTile key={idx} name={name} />
          ))}

          {/* Empty Seats */}
          {Array.from({ length: Math.max(0, 5 - participants.length) }).map((_, idx) => (
             <div key={`empty-${idx}`} className="aspect-[3/4] rounded-lg border border-ledger-border/30 bg-ledger-surface/30 flex items-center justify-center">
               <span className="text-ledger-border text-sm uppercase tracking-widest">Empty Seat</span>
             </div>
          ))}
        </div>
      </div>
      
      {/* Warning Modal */}
      {showWarning && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
           <div className="max-w-md w-full bg-ledger-surface border border-red-900/50 p-8 rounded-2xl text-center shadow-2xl relative overflow-hidden">
             
             {/* Progress Bar Background */}
             <div className="absolute top-0 left-0 h-1 bg-red-900 w-full">
                <div 
                  className="h-full bg-red-500 transition-all duration-1000 ease-linear" 
                  style={{ width: `${(timeLeft / AUTO_EXIT_SECONDS) * 100}%` }}
                />
             </div>

             <div className="mb-6 relative">
               <div className="w-20 h-20 bg-red-900/20 rounded-full flex items-center justify-center mx-auto animate-pulse">
                 <AlertTriangle className="w-10 h-10 text-red-500" />
               </div>
               <div className="absolute top-0 right-0 left-0 bottom-0 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white drop-shadow-lg">{timeLeft}s</span>
               </div>
             </div>
             
             <h3 className="text-2xl font-bold text-white mb-2">Focus Broken</h3>
             <p className="text-ledger-muted mb-8 leading-relaxed">
               You left the study hall. Your seat is being held for <span className="text-white font-semibold">{timeLeft} seconds</span> before auto-removal.
             </p>
             
             <button 
                onClick={handleDismissWarning}
                className="w-full py-4 bg-ledger-accent hover:bg-ledger-accentHover text-white rounded-xl font-bold text-lg tracking-wide transition-all shadow-lg shadow-teal-900/20 flex items-center justify-center gap-2"
             >
               <Play className="w-5 h-5 fill-current" />
               Resume Session
             </button>
           </div>
        </div>
      )}
    </div>
  );
};