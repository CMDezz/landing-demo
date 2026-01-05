import { create } from 'zustand';

interface DemoState {
  message: string;
  setMessage: (msg: string) => void;
}

export const useDemoStore = create<DemoState>((set) => ({
  message: '',
  setMessage: (msg) => set({ message: msg }),
}));
