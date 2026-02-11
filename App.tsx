import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Room } from './pages/Room';
import { PrivateRoom } from './pages/PrivateRoom';
import { SystemCheck } from './pages/SystemCheck';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/room/private" element={<PrivateRoom />} />
        <Route path="/room/private/:roomId" element={<Room />} />
        <Route path="/room/:type" element={<Room />} /> {/* type = public */}
        <Route path="/test" element={<SystemCheck />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;