"use client";

import { useEffect, useRef, useState } from "react";
import { Song } from "@/store/playerStore";

export function useAudioController(
  song: Song | null,
  isPlaying: boolean,
  volume: number,
  onEnded: () => void
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!audioRef.current || !song) return;

    if (audioRef.current.src !== song.audioUrl) {
      audioRef.current.src = song.audioUrl;
      audioRef.current.currentTime = 0; // reset time برای آهنگ جدید
    }

    if (isPlaying) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause(); // ✅ اضافه کردن pause
    }
  }, [song, isPlaying]);

  // کنترل volume
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = volume;
  }, [volume]);

  // update progress
  const onTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
    setProgress(
      (audioRef.current.currentTime / (audioRef.current.duration || 1)) * 100
    );
  };

  // seek کردن روی progress bar
  const seek = (percent: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime =
      (audioRef.current.duration || 0) * percent;
  };

  return { audioRef, progress, currentTime, onTimeUpdate, seek, onEnded };
}
