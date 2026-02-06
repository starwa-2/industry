
import React from 'react';
import { User, ViewState } from '../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onNavigate: (view: ViewState) => void;
}

const ProfileView: React.FC<ProfileProps> = ({ user, onLogout, onNavigate }) => {
  const ProfileItem = ({ icon, label, value }: any) => (
    <div className="bg-white p-6 rounded-[2rem] border border-gray-50 shadow-sm flex items-center space-x-4 mb-4">
      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{label}</span>
        <span className="text-sm font-bold text-gray-900 tracking-tight">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
      <div className="px-8 pt-14 pb-12 flex flex-col items-center bg-white shadow-sm z-20">
        <div className="w-24 h-24 bg-blue-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-blue-200 mb-6 relative">
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 border-4 border-white rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full" />
          </div>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">{user.fullName}</h1>
        <div className="mt-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100">
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{user.role} Account</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-8">
        <div className="mb-6 px-2">
          <label className="text-[11px] font-black text-gray-300 uppercase tracking-widest">Personal Details</label>
        </div>

        <ProfileItem 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
          label="Employee ID"
          value={user.employeeId}
        />

        <ProfileItem 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>}
          label="Work Email"
          value={user.email}
        />

        <div className="mt-8 mb-6 px-2">
          <label className="text-[11px] font-black text-gray-300 uppercase tracking-widest">Security & Account</label>
        </div>

        <button 
          onClick={onLogout}
          className="w-full bg-red-50 p-6 rounded-[2rem] border border-red-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-transform mb-32"
        >
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-sm font-black text-red-600 tracking-tight">Sign Out</span>
              <span className="text-[10px] text-red-400 font-medium tracking-tight">Safely terminate session</span>
            </div>
          </div>
          <svg className="w-5 h-5 text-red-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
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
        <button onClick={() => onNavigate('SETTINGS')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Settings</span>
        </button>
        <button onClick={() => onNavigate('PROFILE')} className="flex flex-col items-center space-y-1">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileView;
