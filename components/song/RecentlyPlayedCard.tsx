import Image from "next/image";

type RecentlyPlayedItem = {
  id: number;
  song_id: number;
  song_title: string;
  song_artist: string;
  song_image: string;
};

export function RecentlyPlayedCard({ item }: { item: RecentlyPlayedItem }) {
  return (
    <div className="w-36 flex flex-col gap-2 cursor-pointer hover:bg-zinc-800 p-3 rounded">
      <Image
        src={item.song_image}
        alt={item.song_title}
        width={144}
        height={144}
        className="rounded object-cover"
      />
      <p className="text-sm font-semibold truncate">{item.song_title}</p>
      <p className="text-xs text-zinc-400 truncate">{item.song_artist}</p>
    </div>
  );
}
