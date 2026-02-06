
import React, { useState, useEffect } from 'react';
import { JobTokens, CaptureSession } from '../types';
import { extractTokensFromImage } from '../services/geminiService';

interface VerifyProps {
  capture: CaptureSession;
  onSave: (session: CaptureSession) => void;
  onCancel: () => void;
  isOnline: boolean;
}

const VerifyView: React.FC<VerifyProps> = ({ capture, onSave, onCancel, isOnline }) => {
  const [tokens, setTokens] = useState<JobTokens | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function performOCR() {
      try {
        const result = await extractTokensFromImage(capture.imageUrl, capture.imageType);
        if (capture.tokens?.jobNumber) {
          result.jobNumber = capture.tokens.jobNumber;
        }
        setTokens(result);
      } catch (err) {
        console.error("OCR Error", err);
      } finally {
        setLoading(false);
      }
    }
    performOCR();
  }, [capture]);

  const generateFileName = (t: JobTokens) => {
    const safe = (s: string) => s.trim().replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '') || 'NA';
    return `${safe(t.jobNumber)}_${safe(t.batchNumber)}_${safe(t.processName)}_${safe(t.furnaceNumber)}_${safe(t.operatorCode)}_${t.date}_${t.time}_${t.sequenceNumber}_${safe(t.imageStage)}.jpg`;
  };

  const handleFieldChange = (key: keyof JobTokens, val: string) => {
    if (tokens) setTokens({ ...tokens, [key]: val });
  };

  const handleComplete = () => {
    if (tokens) {
      onSave({
        ...capture,
        id: Math.random().toString(36).substr(2, 9),
        tokens,
        fileName: generateFileName(tokens)
      });
    }
  };

  return (
    <div className="h-full w-full bg-[#f8f9fb] flex flex-col overflow-hidden font-sans">
      <div className="px-8 pt-14 pb-6 flex flex-row items-center justify-between">
        <button onClick={onCancel} className="flex items-center space-x-2 text-blue-600 font-bold">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          <span className="text-sm">Retake</span>
        </button>
        <span className="text-gray-900 text-lg font-black">Verify Data</span>
        <div className="w-10 h-10 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-40">
        <div className="px-8 mb-8 relative">
          <div className="aspect-[4/3] rounded-[2.5rem] bg-gray-100 border-4 border-white shadow-xl overflow-hidden relative">
            <img src={capture.imageUrl} className="w-full h-full object-cover" alt="capture preview" />
            <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
              <div className="w-full h-full border-[1.5px] border-blue-400/30 m-8 rounded-xl flex items-center justify-center">
                <span className="bg-black/40 backdrop-blur-md text-[9px] font-black text-white px-3 py-1.5 rounded-full absolute bottom-4 right-4">OCR ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-black text-gray-900">Extracted Data</h2>
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">8 Fields Found</span>
          </div>

          <div className="space-y-4 mb-10">
            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center space-y-4">
                <div className="w-10 h-10 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400 font-bold text-xs uppercase tracking-widest">Identifying Tokens...</p>
              </div>
            ) : tokens && (
              Object.entries(tokens).map(([key, val]) => (
                <div key={key} className="bg-white p-5 rounded-[2rem] border border-gray-50 shadow-sm flex items-center">
                  <div className="w-10 h-10 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16" /></svg>
                  </div>
                  <div className="flex-1 ml-4 overflow-hidden">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <input 
                      value={val}
                      onChange={(e) => handleFieldChange(key as keyof JobTokens, e.target.value)}
                      className="w-full bg-transparent font-bold text-gray-800 text-sm outline-none"
                    />
                  </div>
                  <button className="p-2 text-gray-100">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="mb-8">
            <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4 block">Available Tokens</label>
            <div className="flex flex-wrap gap-2">
              {['Job Number', 'Batch Number', 'Process Name', 'Furnace ID'].map(token => (
                <span key={token} className="px-4 py-2 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-500 shadow-sm">{token}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-8 right-8 flex flex-col items-center">
        <button 
          onClick={handleComplete}
          disabled={loading}
          className="w-full bg-blue-600 py-6 rounded-3xl text-white font-bold flex items-center justify-center space-x-3 shadow-2xl shadow-blue-200 active:scale-95 transition-transform"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
          <span className="text-lg">Save & Sync</span>
        </button>
        
        <div className="mt-8 w-full bg-gray-100 p-6 rounded-3xl border border-gray-200/50">
          <div className="flex items-center space-x-3 mb-2">
             <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
             <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Output Filename</span>
          </div>
          <p className="text-[10px] font-mono font-bold text-gray-500 break-all leading-relaxed">
            {tokens ? generateFileName(tokens) : 'Extracting tokens...'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyView;
