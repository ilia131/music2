"use client";

import { Artist } from "../../models/Artists";
import { useRouter } from "next/navigation";
import Image from "next/image";
type Props = {
  artist: Artist;
};

export default function ArtistCard({ artist }: Props) {
  const router = useRouter();

  return (
    <div
      className="flex flex-col items-center gap-2 p-2 cursor-pointer hover:scale-105 transform transition"
      onClick={() => router.push(`/artist/${artist.id}`)}
    >
      <Image
        width={80}
        height={80}
        src={artist.profile_pic}
        alt={artist.artistname}
        className="w-20 h-20 rounded-full object-cover shadow-lg"
      />
      <p className="text-sm font-medium text-center">{artist.artistname}</p>
    </div>
  );
}
