"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Song } from '../../../models/PlayList'
import SongRow from "@/components/playlist/SongRow";
import { useGetsongidQuery } from "@/redux/services/songidApi";

export default function ArtistPage() {
  const { id } = useParams();
  const [isFollowing, setIsFollowing] = useState(false);
  
  const { data: artist } = useGetsongidQuery({id})
  if (!artist) return <p>Loading...</p>;



  const toggleFollow = () => setIsFollowing((prev) => !prev);

  return (
    <div className=" min-h-screen flex flex-col">
      <div
        className="relative h-80 w-full flex items-end p-6"
        style={{
          backgroundImage: `url(${artist.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat:'no-repeat'
        }}
      >
        <div className="text-white">
          <h1 className="text-4xl font-bold">{artist.name}</h1>
          {artist.bio && <p className="mt-2 max-w-xl">{artist.bio}</p>}
          {artist.monthlyListeners && (
            <p className="mt-1 text-sm text-gray-300">
              {artist.monthlyListeners.toLocaleString()} monthly listeners
            </p>
          )}
        </div>
      </div>

      {/* Songs list */}
      <main className="flex-1 overflow-y-auto p-6 scrollbar-spotify bg-zinc-900">

      <button
            className={`my-4 px-4 py-2 rounded-full text-sm font-semibold transition ${
              isFollowing
                ? "border-white border"
                : "border-white border"
            }`}
            onClick={toggleFollow}
          >
            {isFollowing ? "Following" : "Follow"}
          </button>
        <h2 className="text-2xl font-bold mb-4 text-white">Popular</h2>
        <div className="flex flex-col gap-2 ">
          {artist.songs.map((song: Song, index: number) => (
            <div className="flex items-center gap-6" key={index}>
              <p>{index + 1}</p>
              <SongRow key={index + 1} song={song} index={index} songsList={artist.songs} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
