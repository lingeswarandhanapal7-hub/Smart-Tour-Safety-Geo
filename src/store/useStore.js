import { create } from 'zustand';

export const useStore = create((set) => ({
  // Auth
  isAuthenticated: false,
  user: null,
  login: (userData) => set({ isAuthenticated: true, user: userData }),
  logout: () => set({ isAuthenticated: false, user: null }),

  // Safety status
  safetyStatus: 'safe', // 'safe' | 'warning' | 'danger'
  setSafetyStatus: (status) => set({ safetyStatus: status }),

  // Alerts
  alerts: [
    { id: 1, type: 'info', message: 'Entered geo-fence zone: Downtown Bangkok', time: '2 min ago' },
    { id: 2, type: 'warning', message: 'High-risk area detected nearby', time: '15 min ago' },
    { id: 3, type: 'success', message: 'Identity verified via blockchain', time: '1 hr ago' },
  ],
  addAlert: (alert) => set((state) => ({ alerts: [alert, ...state.alerts] })),

  // Theme
  theme: 'dark',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

  // Language
  language: 'EN',
  setLanguage: (lang) => set({ language: lang }),

  // SOS active
  sosActive: false,
  setSosActive: (v) => set({ sosActive: v }),
}));
