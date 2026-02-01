import SongRow from "@/components/playlist/SongRow";

const playlist = {
  id: 1,
  title: "Chill Hits",
  description: "Relaxing tunes for any mood",
  image: "https://picsum.photos/300",
  songs: [
    {
      id: 1,
      title: "Song 1",
      artist: "Artist 1",
      image: "https://picsum.photos/50?1",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      id: 2,
      title: "Song 2",
      artist: "Artist 2",
      image: "https://picsum.photos/50?2",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
  ],
};

export default function PlaylistPage() {
  return (
    <div className="p-6">
      <div className="flex items-center gap-6 mb-6">
        <img src={playlist.image} className="w-48 h-48 rounded" />
        <div>
          <p className="text-sm uppercase font-semibold">Playlist</p>
          <h1 className="text-4xl font-bold">{playlist.title}</h1>
          <p className="mt-2 text-gray-400">{playlist.description}</p>
        </div>
      </div>

      <div>
        {playlist.songs.map((song, index) => (
          <SongRow key={song.id} song={song} index={index} />
        ))}
      </div>
    </div>
  );
}
