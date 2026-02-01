import { create } from "zustand";
import axios from "axios";
import { Artist } from "@/models/Artists";

interface FeaturedArtistStore {
  featuredArtists: Artist[];
  fetchFeaturedArtists: () => Promise<void>;
}



export const useFeaturedArtistStore = create<FeaturedArtistStore>((set) => ({
  featuredArtists: [],
  setFeaturedArtists: (artists: Artist[]) => set({ featuredArtists: artists }),
  fetchFeaturedArtists: async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/artists/featured/");
      set({ featuredArtists: res.data });
    } catch (err) {
      console.error(err);
    }
  },
}));