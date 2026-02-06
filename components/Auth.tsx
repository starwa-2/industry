
import React, { useState } from 'react';
import { User, UserRole } from '../types';

interface AuthProps {
  isSignup?: boolean;
  onLogin: (user: User) => void;
  onSwitchSignup?: () => void;
  onSwitchLogin?: () => void;
}

const AuthView: React.FC<AuthProps> = ({ isSignup, onLogin, onSwitchSignup, onSwitchLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.OPERATOR);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      fullName: fullName || 'User',
      email,
      role,
      employeeId: employeeId || 'ID-0000'
    });
  };

  if (isSignup) {
    return (
      <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
        <div className="flex-1 overflow-y-auto no-scrollbar px-8 pt-12 pb-10">
          <div className="flex justify-between items-start mb-8">
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
              <p className="text-gray-400 text-sm mt-1">Join the Industrial data capture network.</p>
            </div>
            <button className="p-2 bg-white rounded-full shadow-sm">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path></svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 block">Select Your Role</label>
              <div className="grid grid-cols-3 gap-3">
                {[UserRole.OPERATOR, UserRole.SUPERVISOR, UserRole.ADMIN].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`flex flex-col items-center justify-center py-4 px-2 rounded-2xl border transition-all ${
                      role === r ? 'bg-blue-50 border-blue-600 ring-1 ring-blue-600' : 'bg-white border-gray-100'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full mb-2 flex items-center justify-center ${role === r ? 'bg-blue-100' : 'bg-gray-50'}`}>
                      <svg className={`w-5 h-5 ${role === r ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <span className={`text-[10px] font-bold ${role === r ? 'text-blue-600' : 'text-gray-400'}`}>{r}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </span>
                <input placeholder="Full Name" className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm" value={fullName} onChange={e => setFullName(e.target.value)} />
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" /></svg>
                </span>
                <input placeholder="Employee ID" className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm" value={employeeId} onChange={e => setEmployeeId(e.target.value)} />
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </span>
                <input placeholder="Work Email" className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm" value={email} onChange={e => setEmail(e.target.value)} />
              </div>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </span>
                <input type="password" placeholder="Password" className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
            </div>

            <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-50 flex space-x-4 items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <p className="text-[11px] text-blue-600/70 leading-relaxed">
                Accounts enable automated OCR file naming using system tokens.
                <span className="block mt-1 font-bold">Job Number • Batch Number • Furnace ID</span>
              </p>
            </div>

            <button type="submit" className="w-full bg-blue-600 py-5 rounded-2xl text-white font-bold flex items-center justify-center space-x-2">
              <span>Create Account</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </form>

          <div className="mt-8 text-center">
            <span className="text-sm text-gray-400">Already have an account? </span>
            <button onClick={onSwitchLogin} className="text-sm text-blue-600 font-bold">Sign In</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col items-center justify-center px-8 font-sans">
      <div className="w-20 h-20 bg-blue-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-200 mb-6">
        <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 13V19H5V13H19M19 11H5V5H19V11M3 21H21V13H3V21M3 11H21V3H3V11Z" /></svg>
      </div>
      <h1 className="text-3xl font-black text-gray-900 tracking-tight">Industrial Capture</h1>
      <p className="text-gray-400 text-sm font-medium mt-1 mb-10">Automated OCR Image Management</p>

      <div className="w-full bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Select Role</label>
            <select className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-5 text-sm font-medium outline-none appearance-none" value={role} onChange={e => setRole(e.target.value as UserRole)}>
              <option value={UserRole.OPERATOR}>Operator</option>
              <option value={UserRole.SUPERVISOR}>Supervisor</option>
              <option value={UserRole.ADMIN}>Admin</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Work Email</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </span>
              <input type="email" placeholder="name@company.com" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-5 text-sm outline-none" required value={email} onChange={e => setEmail(e.target.value)} />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">Password</label>
              <button type="button" className="text-[11px] font-bold text-blue-600">Forgot?</button>
            </div>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </span>
              <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-14 pr-5 text-sm outline-none" required value={password} onChange={e => setPassword(e.target.value)} />
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 py-5 rounded-2xl text-white font-bold flex items-center justify-center space-x-2 shadow-xl shadow-blue-100">
            <span>Sign In</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </button>
        </form>

        <div className="mt-8 text-center">
          <span className="text-sm text-gray-400">New to the platform? </span>
          <button onClick={onSwitchSignup} className="text-sm text-blue-600 font-bold">Request access</button>
        </div>
      </div>

      <div className="mt-12 w-full">
        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em] text-center mb-6">Supported OCR Metadata</p>
        <div className="flex flex-wrap justify-center gap-2 px-4">
          {['Job Number', 'Batch Number', 'Furnace Number', 'Process Name', 'Date/Time'].map(token => (
            <span key={token} className="px-4 py-2 bg-white rounded-full text-[10px] font-bold text-gray-400 border border-gray-50">{token}</span>
          ))}
        </div>
        <p className="mt-10 text-[9px] font-bold text-gray-200 tracking-widest text-center uppercase">System Ver. 4.2.0 • End-to-End Encrypted</p>
      </div>
    </div>
  );
};

export default AuthView;
