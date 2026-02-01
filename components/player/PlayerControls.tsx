"use client";

import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from "lucide-react";

type Props = {
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  disabled?: boolean;
  repeat: "none" | "one" | "all";   
  shuffle: boolean;                  
  onToggleShuffle: () => void;       
  onCycleRepeat: () => void;         
};


export function PlayerControls({
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  repeat,
  shuffle,
  onToggleShuffle,
  onCycleRepeat,
  disabled,
}: Props) {
  return (
    <div className="flex items-center gap-4">
    {/* Shuffle */}
    <button
      onClick={onToggleShuffle}
      className={`text-zinc-400 hover:text-white transition ${shuffle ? "text-green-500" : ""}`}
      aria-label="Shuffle"
    >
      <Shuffle size={18} />
    </button>
  
    {/* Previous */}
    <button
      disabled={disabled}
      onClick={onPrev}
      aria-label="Previous"
      className="text-zinc-400 hover:text-white disabled:opacity-40"
    >
      <SkipBack size={22} />
    </button>
  
    {/* Play/Pause */}
    <button
      onClick={onPlayPause}
      aria-label={isPlaying ? "Pause" : "Play"}
      className="bg-white text-black rounded-full w-11 h-11 flex items-center justify-center hover:scale-105 transition"
    >
      {isPlaying ? <Pause size={22} /> : <Play size={22} />}
    </button>
  
    {/* Next */}
    <button
      disabled={disabled}
      onClick={onNext}
      aria-label="Next"
      className="text-zinc-400 hover:text-white disabled:opacity-40"
    >
      <SkipForward size={22} />
    </button>
  
    {/* Repeat */}
    <button
      onClick={onCycleRepeat}
      aria-label="Repeat"
      className={`text-zinc-400 hover:text-white transition ${repeat !== "none" ? "text-green-500" : ""}`}
    >
      <Repeat size={18} />
    </button>
  </div>
  
  );
}
