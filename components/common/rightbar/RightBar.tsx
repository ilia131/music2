"use client";
import { Fragment, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { Play } from "lucide-react";
import FullscreenCover from "@/components/rightbar/FullscreenCover";
import Image from "next/image";

export default function RightBar() {
  const { queue, currentIndex } = useSelector((state: RootState) => state.player);

  const currentSong = queue[currentIndex] || null;
  const [isFollowing, setIsFollowing] = useState(false);

  const [open, setOpen] = useState(false);
  const collaborators = ["Artist 1", "Artist 2", "Artist 3"];

  return (
    <Fragment >
    <nav className="rounded-xl w-[800px] bg-gradient-to-b from-zinc-900 to-zinc-700 
    h-screen p-6 flex flex-col gap-6 ">
      
      {currentSong && (
        <div className="relative rounded-lg overflow-hidden">
          <Image
            width={64}
            height={64}
            src={currentSong.image}
            alt={currentSong.title}
            className="w-full h-64 object-cover"
            onClick={() => setOpen(true)}

          />
          <div className="absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
            <Play size={20} className="text-white" />
          </div>
        </div>
      )}

        <div className="bg-zinc-800 rounded-lg p-4 flex flex-col gap-4">
        <h3 className="text-white font-semibold">Collaborators / Followed Artists</h3>
        <div className="grid  gap-2">
            {collaborators.map((artist) => {
            return (
                <div
                key={artist}
                className="flex items-center justify-between  px-2 py-1 rounded"
                >
                <span className="text-sm text-gray-300">{artist}</span>
                <button
                    onClick={() => setIsFollowing((prev) => !prev)}
                    className={`my-4 px-4 py-2 rounded-full text-[12px] font-semibold transition ${
                      isFollowing
                        ? "border-white border"
                        : "border-white border"
                    }`}
                >
                    {isFollowing ? "Following" : "Follow"}
                </button>
                </div>
            );
            })}
        </div>
        </div>

      {/* Next Song */}
      <div className="bg-zinc-800 rounded-lg p-4 flex flex-col gap-2">
        <h3 className="text-white font-semibold">Next Up</h3>
        {queue[currentIndex + 1] ? (
          <div className="flex items-center gap-2">
            <Image
             width={12}
             height={12}
              src={queue[currentIndex + 1].image}
              alt={queue[currentIndex + 1].title}
              className="w-12 h-12 rounded"
            />
            <div className="flex flex-col">
              <p className="text-sm text-white">{queue[currentIndex + 1].title}</p>
              <p className="text-xs text-gray-300">{queue[currentIndex + 1].artist}</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No song next</p>
        )}
      </div>
    </nav>
    {open && currentSong && (
        <FullscreenCover
          image={currentSong.image}
          title={currentSong.title}
          artist={currentSong.artist}
          onClose={() => setOpen(false)}
        />
      )}
    </Fragment>
  );
}
