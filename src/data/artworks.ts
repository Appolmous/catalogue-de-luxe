// Artwork data with the uploaded images and additional generated pieces
import birdSculpture1 from '@/assets/artworks/bird-sculpture-1.jpeg';
import birdSculpture2 from '@/assets/artworks/bird-sculpture-2.jpeg';

export interface Artwork {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  dimensions: string;
  description: string;
  image: string;
  images: string[];
  price: string;
  artistBio: string;
  provenance?: string;
  exhibition?: string;
}

export const artworks: Artwork[] = [
  {
    id: 'gormley-bird-field',
    title: 'Bird in Field',
    artist: 'Antony Gormley',
    year: 2023,
    medium: 'Cast iron',
    dimensions: '185 × 120 × 95 cm',
    description: 'A monumental sculpture exploring themes of presence and absence in landscape. The bird form, rendered in Gormley\'s signature style, creates a dialogue between the organic and the manufactured, questioning our relationship with nature and space.',
    image: birdSculpture1,
    images: [birdSculpture1, birdSculpture2],
    price: 'POA',
    artistBio: 'Antony Gormley is widely acclaimed for his sculptures, installations and public artworks that investigate the relationship of the human body to space. His work has developed the potential opened up by sculpture since the 1960s through a critical engagement with both his own body and those of others.',
    provenance: 'Direct from the artist\'s studio',
    exhibition: 'Featured in "Contemporary Monumentality", White Cube Gallery, 2023'
  },
  {
    id: 'kiefer-ash-painting',
    title: 'Aschenblume',
    artist: 'Anselm Kiefer',
    year: 2022,
    medium: 'Oil, ash, and lead on canvas',
    dimensions: '280 × 380 cm',
    description: 'A monumental canvas layered with ash and lead, exploring themes of destruction and renewal. Kiefer\'s signature use of unconventional materials creates a tactile landscape that speaks to memory, history, and transformation.',
    image: '/api/placeholder/400/500',
    images: ['/api/placeholder/400/500', '/api/placeholder/400/500'],
    price: '€850,000',
    artistBio: 'Anselm Kiefer is a German painter and sculptor. He studied with Peter Dreher and Horst Antes at the end of the 1960s. His works incorporate materials such as straw, ash, clay, lead, and shellac.',
    exhibition: 'Gagosian Gallery, New York, 2023'
  },
  {
    id: 'fontana-concetto-spaziale',
    title: 'Concetto Spaziale, Attese',
    artist: 'Lucio Fontana',
    year: 1965,
    medium: 'Waterpaint on canvas',
    dimensions: '65 × 54 cm',
    description: 'One of Fontana\'s iconic "slash" paintings from his Spatial Concept series. The precise cuts through the canvas create actual space, challenging the traditional boundaries between painting and sculpture.',
    image: '/api/placeholder/400/500',
    images: ['/api/placeholder/400/500'],
    price: '€1,200,000',
    artistBio: 'Lucio Fontana was an Italian painter, sculptor and theorist of Argentine birth. He is mostly known as the founder of Spatialism and his slashed canvases.',
    provenance: 'Private European Collection',
    exhibition: 'Venice Biennale retrospective, 1966'
  },
  {
    id: 'lewitt-wall-drawing',
    title: 'Wall Drawing #1136',
    artist: 'Sol LeWitt',
    year: 2004,
    medium: 'Colored ink wash on wall',
    dimensions: '365 × 365 cm',
    description: 'A site-specific wall drawing executed according to LeWitt\'s precise instructions. The work exemplifies his conceptual approach where the idea becomes the machine that makes the art.',
    image: '/api/placeholder/400/500',
    images: ['/api/placeholder/400/500'],
    price: '$450,000',
    artistBio: 'Sol LeWitt was an American artist linked to various movements, including Conceptual art and Minimalism. He is known for his wall drawings and "structures" (a term he preferred to "sculptures").',
    exhibition: 'MoMA, "Sol LeWitt: A Wall Drawing Retrospective", 2014'
  },
  {
    id: 'valdes-menina',
    title: 'La Menina de Terciopelo',
    artist: 'Manolo Valdés',
    year: 2023,
    medium: 'Bronze with velvet patina',
    dimensions: '195 × 85 × 60 cm',
    description: 'A contemporary interpretation of Velázquez\'s Las Meninas, rendered in bronze with a sumptuous velvet patina. Valdés continues his dialogue with art history through material transformation.',
    image: '/api/placeholder/400/500',
    images: ['/api/placeholder/400/500'],
    price: '€320,000',
    artistBio: 'Manolo Valdés is a Spanish artist working in painting, sculpture, and mixed media. His work often references and reinterprets classical European paintings.',
    exhibition: 'Marlborough Gallery, Madrid, 2023'
  },
  {
    id: 'katz-blue-composition',
    title: 'Blue Composition VII',
    artist: 'Nathalie Katz',
    year: 2023,
    medium: 'Acrylic and mixed media on canvas',
    dimensions: '150 × 120 cm',
    description: 'An abstract composition exploring the emotional resonance of blue. Katz layers translucent glazes to create depth and luminosity, inviting contemplation on color and form.',
    image: '/api/placeholder/400/500',
    images: ['/api/placeholder/400/500'],
    price: '€85,000',
    artistBio: 'Nathalie Katz is a contemporary painter known for her explorations of color and light through abstract compositions.',
    exhibition: 'Upcoming solo show, Galerie Lelong, Paris, 2024'
  }
];

export const getFeaturedArtworks = (limit = 6) => artworks.slice(0, limit);
export const getArtworkById = (id: string) => artworks.find(artwork => artwork.id === id);
export const getArtworksByArtist = (artist: string) => artworks.filter(artwork => artwork.artist === artist);