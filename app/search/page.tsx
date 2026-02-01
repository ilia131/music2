'use client'

import { Section } from "@/components/common/section/Section";
import { useState , useEffect } from "react";
import Image from "next/image";
import SearchResultCard from "@/components/search/SearchResultCard";
import CircleCard from "@/components/common/circlecard/CircleCard";
import { useSearchParams } from "next/navigation";
import SquareCard from "@/components/common/squarecard/squarecard";
export default function SearchPage() {
  const [results, setResults] = useState<any[]>([]);
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
        
  
 
 
  const allSongs = [  { id: 1, title: "Song 1", artist: "Artist 1", image: "https://picsum.photos/50?1", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", }, { id: 2, title: "Song 2", artist: "Artist 2", image: "https://picsum.photos/50?2", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", }, { id: 3, title: "Chill Vibes", artist: "Artist 3", image: "https://picsum.photos/50?3", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", }, ];
  const mockData = {
    topResult: {
      type: "song", 
      title: "Chill Vibes",
      artist: "Artist 3",
      image: "https://picsum.photos/200?top",
    },
  
    songs: [...allSongs],
  
    artists: [
      { id: 1, name: "Artist 3", image: "https://picsum.photos/100?1" },
      { id: 2, name: "Artist 33", image: "https://picsum.photos/100?2" },
    ],
  
    featuring: [
      { id: 1, name: "Feat Artist 1", image: "https://picsum.photos/100?3" },
    ],
  
    albums: [
      { id: 1, title: "Chill Album", image: "https://picsum.photos/150?4" },
    ],
  
    playlists: [
      { id: 1, title: "Chill Playlist", image: "https://picsum.photos/150?5" },
    ],
  
    profiles: [
      { id: 1, name: "User Chill", image: "https://picsum.photos/100?6" },
    ],
  };


  function searchMockData(query: string) {
    const q = query.toLowerCase();
  
    return {
      topResult: mockData.songs.find(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q)
      ),
  
      songs: mockData.songs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q)
      ),
  
      artists: mockData.artists.filter((a) =>
        a.name.toLowerCase().includes(q)
      ),
  
      featuring: mockData.featuring.filter((a) =>
        a.name.toLowerCase().includes(q)
      ),
  
      albums: mockData.albums.filter((a) =>
        a.title.toLowerCase().includes(q)
      ),
  
      playlists: mockData.playlists.filter((p) =>
        p.title.toLowerCase().includes(q)
      ),
  
      profiles: mockData.profiles.filter((p) =>
        p.name.toLowerCase().includes(q)
      ),
    };
  }
  useEffect(() => {
    if (!query.trim()) {
      setResults(null);
      return;
    }
  
    setResults(searchMockData(query));
  }, [query]);
 
  if (!query) {
    return (
      <div className="p-6 text-gray-400">
        Search for songs, artists, albums...
      </div>
    );
  }

  

  return (
    <div className="p-6 flex flex-col gap-10 text-white">
      {/* TOP RESULT + SONGS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Top Result */}
        <div className="bg-zinc-800 rounded-xl p-4 hover:bg-zinc-700 transition">
          {/* <p className="text-sm text-gray-400 mb-2">Top result</p> */}

          <Image
            height={128}
            width={128}
            alt="topResult"
            src={mockData.topResult.image}
            className="w-32 h-32 rounded mb-4"
          />

          <h3 className="text-xl font-bold">
            {mockData.topResult.title}
          </h3>

          <p className="text-gray-400">{mockData.topResult.artist}</p>
        </div>

        {/* Songs Table */}
        <div className="lg:col-span-2">
          <p className="text-sm text-gray-400 mb-2">Songs</p>

          <div className="flex flex-col">
            {mockData.songs.map((song, index) => (
              <SearchResultCard
                key={song.id}
                song={song}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ARTISTS */}
      <Section title="Artists">
        <div className="flex">
        {mockData.artists.map((artist) => (
          <CircleCard key={artist.id} item={artist} />
        ))}
        </div>
      </Section>

      {/* FEATURING */}
      <Section title="Featuring">
      <div className="flex">
        {mockData.artists.map((artist) => (
          <CircleCard key={artist.id} item={artist} />
        ))}
        </div>
      </Section>

      {/* ALBUMS */}
      <Section title="Albums">
        {mockData.albums.map((album) => (
          <SquareCard key={album.id} item={album} />
        ))}
      </Section>

      {/* PLAYLISTS */}
      <Section title="Playlists">
        {mockData.playlists.map((pl) => (
          <SquareCard key={pl.id} item={pl} />
        ))}
      </Section>

      {/* PROFILES */}
      <Section title="Profiles">
      <div className="flex">
        {mockData.artists.map((artist) => (
          <CircleCard key={artist.id} item={artist} />
        ))}
        </div>
      </Section>
    </div>
  );
}
