import Link from "next/link";
import Image from "next/image";
import { Playlist } from "@/models/PlayList";

export default function FeaturedPlaylist({ playlist }: { playlist: Playlist }) {
  return (
    <Link href={`/playlist/${playlist.id}`}>
      <div
        className="
          w-42
          p-3
          rounded-lg
          cursor-pointer
          transition
          duration-200
          hover:bg-zinc-800
          group
        "
      >
        {/* Image */}
        <div className="relative w-full aspect-square mb-3">
          <Image
            src={playlist.image}
            alt={playlist.title}
            fill
            className="rounded-md object-cover shadow-lg"
          />
        </div>

        {/* Title */}
        <p
          className="
            text-sm
            font-medium
            leading-snug
            line-clamp-2
          "
        >
          {playlist.title}
        </p>
      </div>
    </Link>
  );
}
