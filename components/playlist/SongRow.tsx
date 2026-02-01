"use client";

import { useDispatch } from "react-redux";
import { setQueue } from "@/redux/features/playerSlice"; 
import { Song } from "@/redux/features/playerSlice";
import { usePlaySongMutation } from "@/redux/services/songApiSlice";
import { useGetviewsQuery , usePostviewsMutation } from "@/redux/services/viewApiSlice";
import Image from "next/image";
import { useEffect, useState } from "react";

type Props = {
  song: Song;
  index: number;
  songsList: Song[];
};


export default function SongRow({ song, index, songsList }: Props) {
  const dispatch = useDispatch();
  const [playSong] = usePlaySongMutation();
  const perview = song.unique_id
  const {data : view} = useGetviewsQuery(perview)
  const [totalview , setTotalView] = useState<number>(0)
 
  console.log(song.unique_id)
 
  const handleClick = async () => {
    const songsWithAudioUrl = songsList.map(s => ({
      ...s,
      audioUrl: s.track, 
    }));
    dispatch(setQueue({ songs: songsWithAudioUrl, startIndex: index }));

    try {
      await playSong(song.id).unwrap();
      console.log("Song marked as recently played!");
    } catch (err) {
      console.error("Failed to mark song as played", err);
    }
  };

  return (
    <div
      className="flex items-center justify-between p-2 w-full hover:bg-zinc-800 cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex items-center gap-4">
        <Image
        width={12}
        height={12}
        src={song.image} alt={song.title} className="w-12 h-12 rounded"
        />
        <div>
          <p className="text-sm">{song.title}</p>
          <div className="text-xs text-zinc-400">
            {view? (view[0]?.total_views? <p>    {view[0]?.total_views} </p>: <p>0</p>) : (<p>0</p>)} 
          </div>
        </div>
      </div>
    </div>
  );
}

