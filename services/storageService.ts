
import { CaptureSession } from "../types";

const STORAGE_KEY = 'industrial_capture_sessions';

export const storageService = {
  getSessions: (): CaptureSession[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveSession: (session: CaptureSession): void => {
    const sessions = storageService.getSessions();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([session, ...sessions]));
  },

  updateSessionStatus: (id: string, status: 'synced'): void => {
    const sessions = storageService.getSessions();
    const updated = sessions.map(s => s.id === id ? { ...s, status } : s);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  },

  syncPending: async (onSync: (id: string) => void) => {
    const sessions = storageService.getSessions();
    const pending = sessions.filter(s => s.status === 'pending');
    
    for (const session of pending) {
      // Simulate network latency for sync
      await new Promise(resolve => setTimeout(resolve, 800));
      storageService.updateSessionStatus(session.id, 'synced');
      onSync(session.id);
    }
  }
};
