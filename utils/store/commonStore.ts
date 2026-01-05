import { create } from 'zustand';

interface CommonState {
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useCommonStore = create<CommonState>((set) => ({
  loading: false,
  setLoading: (loading) => set({ loading }),
}));
