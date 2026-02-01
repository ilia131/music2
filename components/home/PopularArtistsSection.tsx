import { Section } from "../common/section/Section";
import { Artist } from "@/models/Artists";
import ArtistCard from "../artists/ArtistCard";

interface PopularArtistsSectionProps {
    featuredArtists: Artist[];
  }
  
export function PopularArtistsSection({ featuredArtists }: PopularArtistsSectionProps) {
    return (
      <Section title="Popular Artists">
            <h2 className="text-2xl font-bold mb-4 text-white">
               Popular Artists
             </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-1">
          {featuredArtists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </Section>
    );
  }
  