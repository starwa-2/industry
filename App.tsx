
import React, { useState, useEffect } from 'react';
import { ViewState, User, UserRole, CaptureSession } from './types';
import AuthView from './components/Auth';
import DashboardView from './components/Dashboard';
import VerifyView from './components/Verify';
import ReportsView from './components/Reports';
import SettingsView from './components/Settings';
import ProfileView from './components/Profile';
import { storageService } from './services/storageService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('AUTH');
  const [user, setUser] = useState<User | null>(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [sessions, setSessions] = useState<CaptureSession[]>([]);
  const [currentCapture, setCurrentCapture] = useState<Partial<CaptureSession> | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    setSessions(storageService.getSessions());

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (isOnline) {
      storageService.syncPending((id) => {
        setSessions(prev => prev.map(s => s.id === id ? { ...s, status: 'synced' } : s));
      });
    }
  }, [isOnline]);

  const handleLogin = (u: User) => {
    setUser(u);
    setView('DASHBOARD');
  };

  const handleCaptureStart = (imageUrl: string, imageType: string, jobNumber: string) => {
    setCurrentCapture({ 
      imageUrl, 
      imageType, 
      status: 'pending', 
      timestamp: Date.now(),
      tokens: { jobNumber } as any
    });
    setView('VERIFY');
  };

  const handleSaveCapture = (session: CaptureSession) => {
    if (!user) return;
    
    const sessionWithUploader = {
      ...session,
      uploadedBy: user.fullName,
      uploaderRole: user.role
    };

    storageService.saveSession(sessionWithUploader);
    setSessions(prev => [sessionWithUploader, ...prev]);
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setView('AUTH');
  };

  return (
    <div className="h-full flex flex-col relative text-gray-900 overflow-hidden font-sans">
      {view === 'AUTH' && <AuthView onLogin={handleLogin} onSwitchSignup={() => setView('SIGNUP')} />}
      {view === 'SIGNUP' && <AuthView isSignup onLogin={handleLogin} onSwitchLogin={() => setView('AUTH')} />}
      
      {view === 'DASHBOARD' && user && (
        <DashboardView 
          user={user} 
          isOnline={isOnline} 
          sessions={sessions} 
          onCapture={handleCaptureStart}
          onLogout={handleLogout}
          onNavigate={(v) => setView(v)}
        />
      )}

      {view === 'VERIFY' && currentCapture && (
        <VerifyView 
          capture={currentCapture as CaptureSession} 
          onSave={handleSaveCapture} 
          onCancel={() => setView('DASHBOARD')}
          isOnline={isOnline}
        />
      )}

      {view === 'REPORTS' && user && (
        <ReportsView 
          sessions={sessions} 
          onBack={() => setView('DASHBOARD')}
          onNavigate={(v) => setView(v)}
        />
      )}

      {view === 'SETTINGS' && user && (
        <SettingsView 
          onNavigate={(v) => setView(v)}
        />
      )}

      {view === 'PROFILE' && user && (
        <ProfileView 
          user={user}
          onLogout={handleLogout}
          onNavigate={(v) => setView(v)}
        />
      )}
    </div>
  );
};

export default App;
