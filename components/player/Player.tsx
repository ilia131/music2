"use client";
import Image from "next/image";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/redux/store";
import { togglePlay, playNext, playPrev, setVolume } from "@/redux/features/playerSlice";
import { PlayerControls } from "./PlayerControls";
import VolumeControl from "./VolumeControl";
import { useAudioController} from "@/hooks/player/useAudioPlayer";

export default function Player() {
  const { isPlaying, queue, currentIndex, volume } = useSelector(
    (state: RootState) => state.player
  );
  const dispatch = useDispatch<AppDispatch>();

  const currentSong =
    currentIndex >= 0 && currentIndex < queue.length
      ? queue[currentIndex]
      : null;

  const { audioRef, progress, onTimeUpdate, seek } = useAudioController(
    currentSong,
    isPlaying,
    volume,
    () => dispatch(playNext())
  );


  const handlePlayPause = () => {
   
      dispatch(togglePlay());
    
  };
  
  // هندلر Next
  const handleNext = () => {
   
      dispatch(playNext());
   
  };
  
  // هندلر Previous
  const handlePrev = () => {
 
      dispatch(playPrev());
   
  };

  if (!currentSong) return null;

  return (
    <div className="h-24 bg-zinc-950 border-t z-99 border-zinc-800 px-6 flex items-center justify-between">
    
      <div className="flex items-center gap-4 w-1/3">
      <Image
        src={currentSong.image}
        alt={currentSong.title}
        width={48} 
        height={48} 
        className="rounded"
       />
        <div>
          <p className="text-sm font-medium">{currentSong.title}</p>
          <p className="text-xs text-zinc-400">{currentSong.artist}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2 w-1/3">
        <PlayerControls
          isPlaying={isPlaying}
          onPlayPause={handlePlayPause}
          onNext={handleNext}
          onPrev={handlePrev}
          disabled={queue.length <= 1}
          repeat="none"
          shuffle={false}
          onToggleShuffle={() => {}}
          onCycleRepeat={() => {}}
           />

        <div
          data-testid="progress-bar"

          className="w-full h-1 bg-zinc-700 ro unded cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            seek(percent);
          }}
        >
        <div
            data-testid="progress-filled"

            className="h-1 bg-white rounded "
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="w-1/3 flex justify-end">
        <VolumeControl
          volume={volume}
          onChange={(v) => dispatch(setVolume(v))}
        />
      </div>

      <audio ref={audioRef} onTimeUpdate={onTimeUpdate} onEnded={() => dispatch(playNext())} />
    </div>
  );
}
