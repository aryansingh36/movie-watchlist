import { create } from 'zustand';

interface ToastState {
  message: string;
  show: (message: string) => void;
  clear: () => void;
}

export const useToastStore = create<ToastState>()((set) => ({
  message: '',
  show: (message) => set({ message }),
  clear: () => set({ message: '' }),
}));
