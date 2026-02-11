import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Copy, ArrowRight, Lock, Key } from 'lucide-react';
import { Layout } from '../components/Layout';
import { generateRoomCode } from '../services/storage';

export const PrivateRoom: React.FC = () => {
  const navigate = useNavigate();
  const [joinCode, setJoinCode] = useState('');
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  const handleCreate = () => {
    const code = generateRoomCode();
    setCreatedCode(code);
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (joinCode.length > 3) {
      navigate(`/room/private/${joinCode}`);
    }
  };

  const copyToClipboard = () => {
    if (createdCode) {
      navigator.clipboard.writeText(createdCode);
      alert("Code copied to clipboard");
    }
  };

  const enterCreatedRoom = () => {
    if (createdCode) {
      navigate(`/room/private/${createdCode}`);
    }
  };

  return (
    <Layout>
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Create Room Section */}
          <div className="bg-ledger-surface border border-ledger-border p-8 rounded-2xl flex flex-col">
            <div className="mb-6">
              <div className="w-12 h-12 bg-ledger-bg rounded-lg flex items-center justify-center mb-4 border border-ledger-border">
                <Lock className="w-6 h-6 text-ledger-accent" />
              </div>
              <h2 className="text-xl font-bold text-white">Create Private Room</h2>
              <p className="text-ledger-muted text-sm mt-2">Generate a secure code for your study group.</p>
            </div>

            {createdCode ? (
              <div className="flex-grow flex flex-col justify-between space-y-4">
                <div className="bg-ledger-bg border border-ledger-accent/50 p-4 rounded-lg text-center">
                  <span className="block text-xs text-ledger-muted uppercase mb-1">Room Code</span>
                  <div className="text-3xl font-mono font-bold text-ledger-accent tracking-widest">{createdCode}</div>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={copyToClipboard}
                    className="w-full py-3 bg-ledger-border hover:bg-ledger-surface border border-transparent hover:border-ledger-muted text-white rounded-lg flex items-center justify-center gap-2 transition-all"
                  >
                    <Copy className="w-4 h-4" /> Copy Code
                  </button>
                  <button 
                    onClick={enterCreatedRoom}
                    className="w-full py-3 bg-ledger-accent hover:bg-ledger-accentHover text-white rounded-lg font-semibold transition-all"
                  >
                    Enter Room Now
                  </button>
                </div>
                <p className="text-xs text-center text-ledger-muted">Code expires when room is empty.</p>
              </div>
            ) : (
               <div className="mt-auto">
                <button 
                  onClick={handleCreate}
                  className="w-full py-3 bg-ledger-surface hover:bg-ledger-bg border border-ledger-border hover:border-ledger-accent text-white rounded-lg font-semibold transition-all"
                >
                  Generate Code
                </button>
               </div>
            )}
          </div>

          {/* Join Room Section */}
          <div className="bg-ledger-surface border border-ledger-border p-8 rounded-2xl flex flex-col">
            <div className="mb-6">
              <div className="w-12 h-12 bg-ledger-bg rounded-lg flex items-center justify-center mb-4 border border-ledger-border">
                <Key className="w-6 h-6 text-indigo-400" />
              </div>
              <h2 className="text-xl font-bold text-white">Join Private Room</h2>
              <p className="text-ledger-muted text-sm mt-2">Enter the code shared by your study partner.</p>
            </div>

            <form onSubmit={handleJoin} className="flex-grow flex flex-col justify-end space-y-4">
              <div>
                <label className="block text-xs font-medium text-ledger-muted uppercase mb-1">Joining Code</label>
                <input 
                  type="text" 
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="LR-XXXX"
                  className="w-full bg-ledger-bg border border-ledger-border rounded-lg px-4 py-3 text-white font-mono placeholder-ledger-muted/30 focus:outline-none focus:border-indigo-500 transition-colors uppercase"
                />
              </div>
              <button 
                type="submit"
                disabled={joinCode.length < 3}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-ledger-border disabled:text-ledger-muted text-white rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                Join Room <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </Layout>
  );
};
