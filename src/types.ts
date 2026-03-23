export interface Project {
  id: string;
  title: string;
  brand: string;
  category: 'TV Ads' | 'Fashion' | 'Jewelry Ads' | 'Clothing Ads' | 'Commercials';
  year: string;
  thumbnail: string;
  description: string;
  videoUrl?: string;
  gallery?: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
}

export interface Testimonial {
  id: string;
  brand: string;
  quote: string;
  author: string;
}

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'N°5 L’EAU Campaign',
    brand: 'Chanel',
    category: 'Fashion',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/chanel-ad/800/1000',
    description: 'A cinematic exploration of the iconic N°5 fragrance for a new generation.',
  },
  {
    id: '2',
    title: 'Aria Collection',
    brand: 'Gucci',
    category: 'Fashion',
    year: '2023',
    thumbnail: 'https://picsum.photos/seed/gucci-ad/800/1000',
    description: 'High-fashion campaign featuring the latest Aria collection pieces.',
  },
  {
    id: '3',
    title: 'Golden Hour',
    brand: 'Luxe Jewelry',
    category: 'Jewelry Ads',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/jewelry/800/1000',
    description: 'A cinematic showcase of the 2024 Summer Collection.',
  },
  {
    id: '4',
    title: 'Timeless Beauty',
    brand: 'Aura Cosmetics',
    category: 'Commercials',
    year: '2023',
    thumbnail: 'https://picsum.photos/seed/beauty/800/1000',
    description: 'Global campaign for the organic skincare line.',
  },
  {
    id: '5',
    title: 'Super Bowl Spot',
    brand: 'AutoMotive',
    category: 'TV Ads',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/tvads/800/1000',
    description: 'High-energy national TV advertisement broadcast.',
  },
  {
    id: '6',
    title: 'Winter Essentials',
    brand: 'Urban Outfitters',
    category: 'Clothing Ads',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/clothing/800/1000',
    description: 'Showcasing the new winter wardrobe collection.',
  },
  {
    id: '1',
    title: 'N°5 L’EAU Campaign',
    brand: 'Chanel',
    category: 'Fashion',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/chanel-ad/800/1000',
    description: 'A cinematic exploration of the iconic N°5 fragrance for a new generation.',
  },
  {
    id: '1',
    title: 'N°5 L’EAU Campaign',
    brand: 'Chanel',
    category: 'Fashion',
    year: '2024',
    thumbnail: 'https://picsum.photos/seed/chanel-ad/800/1000',
    description: 'A cinematic exploration of the iconic N°5 fragrance for a new generation.',
  },
];

export const MOCK_BRANDS: Brand[] = [
  { id: '1', name: 'Chanel', logo: 'https://placehold.co/400x160/000000/FFFFFF/png?text=CHANEL' },
  { id: '2', name: 'Gucci', logo: 'https://placehold.co/400x160/000000/FFFFFF/png?text=GUCCI' },
  { id: '3', name: 'Dior', logo: 'https://placehold.co/400x160/000000/FFFFFF/png?text=DIOR' },
  { id: '4', name: 'Prada', logo: 'https://placehold.co/400x160/000000/FFFFFF/png?text=PRADA' },
  { id: '5', name: 'Louis Vuitton', logo: 'https://placehold.co/400x160/000000/FFFFFF/png?text=L.V' },
];
