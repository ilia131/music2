import { Section } from "../common/section/Section";
import FeaturedPlaylist from "@/components/home/FeaturedPlaylist"
import { Playlist} from "@/models/PlayList";

interface RecommendedSectionProps {
    playlists: Playlist[];
}
  
export function RecommendedForTodaySection({ playlists }: RecommendedSectionProps) {
  return (
    <Section >
       
      <div className="flex gap-4 overflow-x-auto pb-2">
        {playlists.map((pl) => (
          <div key={pl.id} className="shrink-0">
            <FeaturedPlaylist playlist={pl} />
          </div>
        ))}
      </div>
    </Section>
  );
}

  