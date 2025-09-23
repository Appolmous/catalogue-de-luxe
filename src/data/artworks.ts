import birdImage1 from '@/assets/artworks/bird-sculpture-1.jpeg';
import birdImage2 from '@/assets/artworks/bird-sculpture-2.jpeg';

export interface Artwork {
  id: string;
  artist: string;
  title: string;
  year?: string;
  images: string[];
  backgroundStyle?: string;
}

export const artworks: Artwork[] = [
  {
    id: 'botero-bird',
    artist: 'Fernando Botero',
    title: 'Bird',
    images: [birdImage1, birdImage2],
  },
  {
    id: 'sousa-horizon',
    artist: 'Denise Sousa', 
    title: 'Low Horizon, 2022',
    year: '2022',
    images: [],
    backgroundStyle: '#f8f8f8'
  },
  {
    id: 'laar-untitled',
    artist: 'Felix van Laar',
    title: 'Untitled, 2021', 
    year: '2021',
    images: [],
    backgroundStyle: 'linear-gradient(90deg, #2a2a2a 55%, #f0f0f0 55%)'
  },
  {
    id: 'grant-black-1',
    artist: 'Leah Grant',
    title: 'Black Minimal',
    images: [],
    backgroundStyle: '#2a2a2a'
  },
  {
    id: 'grant-black-2',
    artist: 'Leah Grant', 
    title: 'Black Minimal, 2020',
    year: '2020',
    images: [],
    backgroundStyle: 'linear-gradient(90deg, #2a2a2a 65%, #f0f0f0 65%)'
  },
  {
    id: 'minimal-black',
    artist: 'Leah Minimal',
    title: 'Black Minimal', 
    images: [],
    backgroundStyle: 'linear-gradient(180deg, #f0f0f0 70%, #2a2a2a 70%)'
  }
];

export const getFeaturedArtworks = (limit = 6) => artworks.slice(0, limit);
export const getArtworkById = (id: string) => artworks.find(artwork => artwork.id === id);
export const getArtworksByArtist = (artist: string) => artworks.filter(artwork => artwork.artist === artist);