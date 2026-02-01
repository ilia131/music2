"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, Search, Clock } from "lucide-react";

type Artist = {
  id: string;
  name: string;
  image: string;
};

const yourArtists: Artist[] = [
  { id: "1", name: "Artist 1", image: "https://picsum.photos/30?1" },
  { id: "2", name: "Artist 2", image: "https://picsum.photos/30?2" },
  { id: "3", name: "Artist 3", image: "https://picsum.photos/30?3" },
];

export default function NavBar() {
  const pathname = usePathname();

  const navItems = [
    { title: "Home", href: "/" },
    { title: "Search", href: "/search" },
    { title: "Library", href: "/library" },
    { title: "Liked Songs", href: "/library/liked" },
  ];

  return (
    <nav className="rounded-xl w-[700px] bg-gradient-to-b from-zinc-900 to-zinc-700 min-h-screen p-6 flex flex-col justify-between">
      
      {/* Your Library */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Your Library</h2>
          <button className="flex items-center gap-1 rounded-2xl bg-zinc-700 text-white px-5 py-2 text-sm font-semibold hover:bg-green-500 hover:text-white transition">
            <Plus size={15} /> Create
          </button>
        </div>
      <div className="flex justify-between gap-3 mt-6">
        <button 
        aria-label="search"
        className="flex items-center gap-2 text-gray-400 hover:text-white hover:bg-zinc-800 p-2 rounded transition">
          <Search size={16} />
        </button>
        <button className="flex items-center gap-2 text-gray-400 text-sm hover:text-white hover:bg-zinc-800 p-2 rounded transition">
         Recents <Clock size={16} /> 
        </button>
      </div>
        {/* Artists */}
        <div className="flex flex-col gap-3">
          {yourArtists.map((artist) => (
            <div key={artist.id} className="flex items-center gap-2">
              <img
                src={artist.image}
                alt={artist.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="grid">
              <span className="">Justin Bebier</span>
              <span className="text-gray-400  text-sm">{artist.name}</span>
              
              </div>
              
            </div>
          ))}
        </div>

        {/* Nav Items */}
        <div className="mt-6 flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`p-2 rounded font-semibold text-sm ${
                pathname === item.href
                  ? "bg-zinc-700 text-white"
                  : "text-gray-400 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {item.title}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom: Search & Recent */}
      
    </nav>
  );
}
