
import React from 'react';
import { CaptureSession, ViewState } from '../types';

interface ReportsProps {
  sessions: CaptureSession[];
  onBack: () => void;
  onNavigate: (view: ViewState) => void;
}

const ReportsView: React.FC<ReportsProps> = ({ sessions, onBack, onNavigate }) => {
  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
      {/* Header */}
      <div className="px-8 pt-14 pb-6 flex flex-row items-center justify-between border-b border-gray-100 bg-white shadow-sm z-20">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">System Reports</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Audit & Upload History</p>
        </div>
        <button onClick={onBack} className="p-2 bg-gray-50 rounded-xl text-gray-400">
           <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-6 pt-6 bg-gray-50/50">
        <div className="space-y-6 pb-32">
          {sessions.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center opacity-40">
              <svg className="w-16 h-16 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-gray-400 font-bold">No reports available</p>
            </div>
          ) : (
            sessions.map((session) => (
              <div key={session.id} className="bg-white rounded-[2rem] p-5 shadow-sm border border-gray-50 flex flex-col space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img src={session.imageUrl} className="w-16 h-16 rounded-2xl object-cover border border-gray-100" alt="file preview" />
                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white ${session.status === 'synced' ? 'bg-green-500' : 'bg-blue-500'}`}>
                      {session.status === 'synced' ? (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Industrial Asset</p>
                    <h3 className="text-sm font-black text-gray-900 truncate leading-tight">{session.fileName}</h3>
                    <p className="text-[11px] text-gray-400 font-medium mt-1">
                      {new Date(session.timestamp).toLocaleDateString()} at {new Date(session.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-gray-50 w-full" />

                <div className="flex justify-between items-center px-1">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex flex-col">
                      <p className="text-[9px] font-black text-gray-300 uppercase tracking-tighter">Uploaded By</p>
                      <p className="text-[11px] font-bold text-gray-700">{session.uploadedBy || 'System User'}</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                    <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{session.uploaderRole || 'Operator'}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Persistent Nav */}
      <div className="h-24 bg-white border-t border-gray-50 flex items-center justify-around px-4">
        <button onClick={() => onNavigate('DASHBOARD')} className="flex flex-col items-center space-y-1 opacity-30">
          <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" /></svg>
          <span className="text-[8px] font-black text-gray-900 uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => onNavigate('REPORTS')} className="flex flex-col items-center space-y-1">
          <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">History</span>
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

export default ReportsView;
