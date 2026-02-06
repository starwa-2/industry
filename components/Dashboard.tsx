
import React, { useRef, useState } from 'react';
import { User, CaptureSession, ViewState } from '../types';

interface DashboardProps {
  user: User;
  isOnline: boolean;
  sessions: CaptureSession[];
  onCapture: (imageUrl: string, imageType: string, jobNumber: string) => void;
  onLogout: () => void;
  onNavigate: (view: ViewState) => void;
}

const DashboardView: React.FC<DashboardProps> = ({ user, isOnline, sessions, onCapture, onLogout, onNavigate }) => {
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [jobNumber, setJobNumber] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onCapture(event.target.result as string, file.type, jobNumber);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
      <div className="px-8 pt-14 pb-6 flex flex-row items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Industrial Capture</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Auto-Naming System Active</p>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => onNavigate('PROFILE')} className="p-2 bg-white rounded-full shadow-sm text-blue-600">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          </button>
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full ${isOnline ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
            <div className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-green-500' : 'bg-orange-500'}`} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{isOnline ? 'Online' : 'Offline'}</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-8">
        <div className="mt-4 mb-8">
          <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3 block">Job Card Number</label>
          <div className="relative">
            <input 
              placeholder="Enter or scan ID..."
              className="w-full bg-white border border-gray-100 rounded-[2rem] px-8 py-5 text-sm font-medium shadow-sm outline-none"
              value={jobNumber}
              onChange={(e) => setJobNumber(e.target.value)}
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <input type="file" ref={cameraInputRef} onChange={handleFile} className="hidden" accept="image/*" capture="environment" />
          <button 
            onClick={() => cameraInputRef.current?.click()}
            className="aspect-square bg-blue-600 rounded-[2.5rem] flex flex-col items-center justify-center space-y-4 shadow-2xl shadow-blue-200 active:scale-95 transition-transform"
          >
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <span className="text-white text-[10px] font-black uppercase tracking-widest">Take Picture</span>
          </button>

          <input type="file" ref={galleryInputRef} onChange={handleFile} className="hidden" accept="image/*" />
          <button 
            onClick={() => galleryInputRef.current?.click()}
            className="aspect-square bg-white border border-gray-100 rounded-[2.5rem] flex flex-col items-center justify-center space-y-4 shadow-sm active:scale-95 transition-transform"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center">
              <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <span className="text-gray-900 text-[10px] font-black uppercase tracking-widest">Upload Image</span>
          </button>
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Available Tokens</label>
            <svg className="w-4 h-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Job Number', 'Batch Number', 'Process Name', 'Furnace Number', 'Operator Code', 'Date', 'Time', 'Image Stage'].map(token => (
              <span key={token} className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-500 shadow-sm">{token}</span>
            ))}
          </div>
        </div>

        <div className="mb-24">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-base font-black text-gray-900">Recent Uploads</h2>
            <button onClick={() => onNavigate('REPORTS')} className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">View All</button>
          </div>
          <div className="space-y-4">
            {sessions.length === 0 ? (
              <div className="py-12 bg-white rounded-[2rem] border border-dashed border-gray-200 flex flex-col items-center">
                <p className="text-gray-300 font-bold text-sm">Waiting for captures...</p>
              </div>
            ) : (
              sessions.slice(0, 5).map(s => (
                <div key={s.id} className="bg-white p-4 rounded-[2rem] border border-gray-50 shadow-sm flex items-center">
                  <img src={s.imageUrl} className="w-14 h-14 rounded-2xl object-cover bg-gray-100" />
                  <div className="flex-1 ml-4 overflow-hidden">
                    <p className="text-xs font-bold text-gray-900 truncate">{s.fileName}</p>
                    <p className="text-[10px] text-gray-400 mt-1">Today at {new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {s.uploadedBy}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${s.status === 'synced' ? 'bg-green-100 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
                    {s.status === 'synced' ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    ) : (
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="h-24 bg-white border-t border-gray-50 flex items-center justify-around px-4">
        <button onClick={() => onNavigate('DASHBOARD')} className="flex flex-col items-center space-y-1">
          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => onNavigate('REPORTS')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">History</span>
        </button>
        <button onClick={() => onNavigate('SETTINGS')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Settings</span>
        </button>
        <button onClick={() => onNavigate('PROFILE')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default DashboardView;
