"use client";

import { Song } from "@/models/Playlist";
import { usePlayerStore } from "@/store/playerStore";

type Props = {
  playlist: {
    id: string;
    title: string;
    image: string;
    songs: Song[];
  };
};

export function PlaylistCard({ playlist }: Props) {
  const setQueue = usePlayerStore((state) => state.setQueue);

  return (
    <div
      className="p-4 bg-zinc-900 rounded hover:bg-zinc-800 cursor-pointer"
      onClick={() => setQueue(playlist.songs, 0)}
    >
      <img src={playlist.image} alt={playlist.title} className="w-full rounded mb-2" />
      <p className="text-sm font-medium">{playlist.title}</p>
      <p className="text-xs text-zinc-400">{playlist.songs.length} songs</p>
    </div>
  );
}
