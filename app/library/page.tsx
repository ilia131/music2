"use client";

import LibraryCard from "@/components/library/LibraryCard";

const userPlaylists = [
  {
    id: "1",
    title: "Chill Hits",
    image: "https://picsum.photos/100?1",
  },
  {
    id: "2",
    title: "Workout",
    image: "https://picsum.photos/100?2",
  },
];

const likedSongs = {
  id: "liked",
  title: "Liked Songs",
  image: "https://picsum.photos/100?3",
};

export default function LibraryPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Library</h1>

      <h2 className="text-xl font-semibold mb-2">Playlists</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {userPlaylists.map((pl) => (
          <LibraryCard key={pl.id} id={pl.id} title={pl.title} image={pl.image} />
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-2">Liked Songs</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <LibraryCard id={likedSongs.id} title={likedSongs.title} image={likedSongs.image} />
      </div>
    </div>
  );
}
