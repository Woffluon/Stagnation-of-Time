import { create } from 'zustand';

interface State {
  started: boolean;
  setStarted: (started: boolean) => void;
}

export const useStore = create<State>((set) => ({
  started: false,
  setStarted: (started) => set({ started }),
}));