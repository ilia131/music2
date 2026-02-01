"use client";

import { usePlayerStore, Song } from "@/store/playerStore";
import Image from "next/image";
type Props = {
  song: Song;
  index: number;
};

export default function SearchResultCard({ song, index }: Props) {
  const setQueue = usePlayerStore((state) => state.setQueue);

  return (
    <div
      className="flex items-center gap-4 p-2 hover:bg-zinc-800 cursor-pointer"
      onClick={() => setQueue([song], 0)}
    >
      <p>{index + 1}</p>
      <Image
       width={40}
       height={40}
       alt="songimage"
      src={song.image} className="w-10 h-10 rounded" />
      <div>
        <p className="font-semibold">{song.title}</p>
        <p className="text-xs text-gray-400">{song.artist}</p>
      </div>
    </div>
  );
}
