import { Playlist, PlaylistFactory, Song } from "../models/PlayList";
import { Artist } from "../models/Artist";

export interface ISongService {
  getFeaturedPlaylists(): Promise<Playlist[]>;
  getTopSongs(): Promise<Song[]>;
  getPopularArtists(): Promise<Artist[]>;
  getArtistById(id: string): Promise<Artist>;
}

export class SongService implements ISongService {
  async getFeaturedPlaylists(): Promise<Playlist[]> {
    const data = [
      { id: "1", name: "Chill Hits", image: "https://picsum.photos/200?1" },
      { id: "2", name: "Workout", image: "https://picsum.photos/200?2" },
      { id: "3", name: "Top 50", image: "https://picsum.photos/200?3" },
      { id: "4", name: "Top 50", image: "https://picsum.photos/200?4" },
      { id: "5", name: "Top 50e", image: "https://picsum.photos/200?4" },

    ];
    return data.map(PlaylistFactory.create);
  }

  async getTopSongs(): Promise<Song[]> {
    return [
      {
        id: "1",
        title: "Song 1",
        artist: "Artist 1",
        image: "https://picsum.photos/50?1",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      },
      {
        id: "2",
        title: "Song 2",
        artist: "Artist 2",
        image: "https://picsum.photos/50?2",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      },
    ];
  }

  async getPopularArtists(): Promise<Artist[]> {
    return [
      {
        id: "1",
        name: "Artist 1",
        image: "https://picsum.photos/200?11",
        topSongs: [
          {
            id: "s1",
            title: "Song 1",
            artist: "Artist 1",
            image: "https://picsum.photos/50?11",
            audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          },
          {
            id: "s2",
            title: "Song 2",
            artist: "Artist 1",
            image: "https://picsum.photos/50?12",
            audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
          },
        ],
      },
      {
        id: "2",
        name: "Artist 2",
        image: "https://picsum.photos/200?12",
        topSongs: [
          {
            id: "s3",
            title: "Song 3",
            artist: "Artist 2",
            image: "https://picsum.photos/50?13",
            audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
          },
        ],
      },
    ];
  }

  async getArtistById(id: string): Promise<Artist> {
    const artists = await this.getPopularArtists();
    const artist = artists.find((a) => a.id === id);
    if (!artist) throw new Error("Artist not found");
    return artist;
  }
}
