import { create } from "zustand";
import { Artist } from "../models/Artists";
import { SongService } from "@/services/SongService";

const songService = new SongService();

type ArtistState = {
  popularArtists: Artist[];
  fetchPopularArtists: () => void;
};

export const useArtistStore = create<ArtistState>((set) => ({
  popularArtists: [],
  fetchPopularArtists: async () => {
    const artists = await songService.getPopularArtists();
    set({ popularArtists: artists });
  },
}));
