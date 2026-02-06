
import React, { useState } from 'react';
import { ViewState } from '../types';

interface SettingsProps {
  onNavigate: (view: ViewState) => void;
}

const SettingsView: React.FC<SettingsProps> = ({ onNavigate }) => {
  const [offlineMode, setOfflineMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const SettingItem = ({ icon, title, description, control }: any) => (
    <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center justify-between mb-4">
      <div className="flex items-center space-x-4">
        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-black text-gray-900 tracking-tight">{title}</span>
          <span className="text-[10px] text-gray-400 font-medium">{description}</span>
        </div>
      </div>
      {control}
    </div>
  );

  const Toggle = ({ value, onToggle }: any) => (
    <button 
      onClick={onToggle}
      className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 ${value ? 'bg-blue-600' : 'bg-gray-200'}`}
    >
      <div className={`w-4 h-4 bg-white rounded-full transition-transform duration-200 ${value ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  );

  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
      <div className="px-8 pt-14 pb-6 flex flex-row items-center justify-between bg-white border-b border-gray-50 z-20 shadow-sm">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">System Settings</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Configuration & Preferences</p>
        </div>
        <button onClick={() => onNavigate('DASHBOARD')} className="p-2 bg-gray-50 rounded-xl text-gray-400">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-8">
        <div className="mb-6 px-2">
          <label className="text-[11px] font-black text-gray-300 uppercase tracking-widest">General Preferences</label>
        </div>

        <SettingItem 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.172l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
          title="Offline Mode"
          description="Continue working without internet"
          control={<Toggle value={offlineMode} onToggle={() => setOfflineMode(!offlineMode)} />}
        />

        <SettingItem 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>}
          title="Auto-Sync"
          description="Sync captures when online"
          control={<Toggle value={autoSync} onToggle={() => setAutoSync(!autoSync)} />}
        />

        <SettingItem 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>}
          title="Notifications"
          description="Receive sync status alerts"
          control={<Toggle value={notifications} onToggle={() => setNotifications(!notifications)} />}
        />

        <div className="mt-10 mb-6 px-2">
          <label className="text-[11px] font-black text-gray-300 uppercase tracking-widest">Storage & Performance</label>
        </div>

        <button className="w-full bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center justify-between mb-4 active:scale-[0.98] transition-transform">
           <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-black text-gray-900 tracking-tight">Clear Local Cache</span>
                <span className="text-[10px] text-gray-400 font-medium">Remove locally stored captures</span>
              </div>
           </div>
           <svg className="w-5 h-5 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>

        <p className="text-center text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] mt-20 mb-32">
          App Version 4.2.0 • Build #829
        </p>
      </div>

      {/* Navigation */}
      <div className="h-24 bg-white border-t border-gray-50 flex items-center justify-around px-4">
        <button onClick={() => onNavigate('DASHBOARD')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => onNavigate('REPORTS')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">History</span>
        </button>
        <button onClick={() => onNavigate('SETTINGS')} className="flex flex-col items-center space-y-1">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Settings</span>
        </button>
        <button onClick={() => onNavigate('PROFILE')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default SettingsView;
