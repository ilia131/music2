import PlaylistCard from "./PlayListCard";

type Playlist = {
  id: number;
  title: string;
  description: string;
  image: string;
};

type Props = {
  title: string;
  playlists: Playlist[];
};

export default function PlaylistSection({ title, playlists }: Props) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {playlists.map((playlist) => (
          <PlaylistCard key={playlist.id} {...playlist} />
        ))}
      </div>
    </section>
  );
}
