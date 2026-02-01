"use client";

import Link from "next/link";

type Props = {
  id: string;
  title: string;
  image: string;
};

export default function LibraryCard({ id, title, image }: Props) {
  return (
    <Link href={`/playlist/${id}`}>
      <div className="bg-zinc-900 p-4 rounded-md hover:bg-zinc-800 cursor-pointer flex items-center gap-4">
        <img src={image} className="w-16 h-16 rounded" />
        <p className="font-semibold">{title}</p>
      </div>
    </Link>
  );
}
