"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useState } from "react";

type Props = {
  volume: number; 
  onChange: (value: number) => void;
};

export default function VolumeControl({ volume, onChange }: Props) {
  const [active, setActive] = useState(false);

  return (
    <div
      className="flex items-center gap-2"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
    >
      {volume === 0 ? (
        <VolumeX size={16} className="text-zinc-400" />
      ) : (
        <Volume2 size={16} className="text-zinc-400" />
      )}

      <div className="relative w-24 h-1 bg-zinc-600 rounded">
        <div
          className={`absolute left-0 top-0 h-1 rounded transition-all ${
            active ? "bg-green-500" : "bg-white"
          }`}
          style={{ width: `${volume * 100}%` }}
        />

    
        <input
          data-testid="volume-slider"
          aria-label="volume"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
}
