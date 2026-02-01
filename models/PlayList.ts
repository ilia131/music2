export interface Song {
  id: string;
  title: string;
  artist: string;
  image: string;
  audioUrl: string;
}

export interface Playlist {
  id: string;
  title: string;
  description?: string;
  image: string;
  songs?: Song[];
}

export interface Artist {
  id: string;
  name: string;
  image: string;
  songs?: Song[];
}

interface PlaylistDTO {
  id: string;
  name: string;
  description?: string;
  image: string;
  songs?: SongDTO[];
}

interface SongDTO {
  id: string;
  title: string;
  artist: string;
  image: string;
  audioUrl: string;
}

interface ArtistDTO {
  id: string;
  name: string;
  image: string;
  songs?: SongDTO[];
}

export class PlaylistFactory {
  static create(data: PlaylistDTO): Playlist {
    return {
      id: data.id,
      title: data.name,
      description: data.description,
      image: data.image,
      songs: data.songs?.map((s) => ({
        id: s.id,
        title: s.title,
        artist: s.artist,
        image: s.image,
        audioUrl: s.audioUrl,
      })),
    };
  }
}

export class ArtistFactory {
  static create(data: ArtistDTO): Artist {
    return {
      id: data.id,
      name: data.name,
      image: data.image,
      songs: data.songs?.map((s) => ({
        id: s.id,
        title: s.title,
        artist: s.artist,
        image: s.image,
        audioUrl: s.audioUrl,
      })),
    };
  }
}
