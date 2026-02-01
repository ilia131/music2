import { create } from "zustand";

export type Song = {
  id: string;
  title: string;
  artist: string;
  audioUrl: string;
  image: string;
};

type PlayerState = {
  queue: Song[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;

  setQueue: (songs: Song[], startIndex?: number) => void;
  togglePlay: () => void;
  playNext: () => void;
  playPrev: () => void;
  setVolume: (v: number) => void;
};

export const usePlayerStore = create<PlayerState>((set, get) => ({
  queue: [],
  currentIndex: 0,
  isPlaying: false,
  volume: 0.8,

  setQueue: (songs, startIndex = 0) =>
    set({
      queue: songs,
      currentIndex: startIndex,
      isPlaying: true,
    }),

  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),

  playNext: () => {
    const { queue, currentIndex } = get();
    if (!queue.length) return;
    set({
      currentIndex: (currentIndex + 1) % queue.length,
      isPlaying: true,
    });
  },

  playPrev: () => {
    const { queue, currentIndex } = get();
    if (!queue.length) return;
    set({
      currentIndex:
        currentIndex === 0 ? queue.length - 1 : currentIndex - 1,
      isPlaying: true,
    });
  },

  setVolume: (v) => set({ volume: v }),
}));
