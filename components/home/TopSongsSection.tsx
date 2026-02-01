import { Section } from "../common/section/Section";
import SongRow from "../playlist/SongRow";
import {  Song } from "@/models/PlayList";

interface TopSongsSectionProps {
    topSongs: Song[];
  }
  
  export function TopSongsSection({ topSongs }: TopSongsSectionProps) {
    return (
      <Section title="Top Songs">
        <div className="flex flex-col gap-2">
          {topSongs.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} songsList={topSongs} />
          ))}
        </div>
      </Section>
    );
}
  