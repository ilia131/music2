"use client";

import SongRow from "@/components/playlist/SongRow";
import { usePlayerStore, Song } from "@/store/playerStore";

const likedSongs: Song[] = [
  {
    id: 1,
    title: "Song 1",
    artist: "Artist 1",
    image: "https://picsum.photos/50?1",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Song 2",
    artist: "Artist 2",
    image: "https://picsum.photos/50?2",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Chill Vibes",
    artist: "Artist 3",
    image: "https://picsum.photos/50?3",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export default function LikedSongsPage() {
  const setQueue = usePlayerStore((state) => state.setQueue);

  return (
    <div className="p-6">
      <div className="flex items-center gap-6 mb-6">
        <img
          src="https://picsum.photos/300"
          className="w-48 h-48 rounded"
          alt="Liked Songs"
        />
        <div>
          <p className="text-sm uppercase font-semibold">Playlist</p>
          <h1 className="text-4xl font-bold">Liked Songs</h1>
          <button
            onClick={() => setQueue(likedSongs, 0)}
            className="mt-4 px-4 py-2 bg-green-500 text-black font-semibold rounded hover:bg-green-400"
          >
            Play All
          </button>
        </div>
      </div>

      <div>
        {likedSongs.map((song, index) => (
          <SongRow key={song.id} song={song} index={index} />
        ))}
      </div>
    </div>
  );
}
