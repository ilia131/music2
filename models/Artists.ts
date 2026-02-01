import {Song} from '@/PlayList'

export type Artist = {
    id: string;
    name: string;
    image: string;
    bio?: string;
    topSongs?: Song[];
};