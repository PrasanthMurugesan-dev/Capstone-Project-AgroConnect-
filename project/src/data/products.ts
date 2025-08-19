import { Product } from '../types';

export const products: Product[] = [
  // Seeds
  {
    id: '1',
    name: 'Premium Hybrid Tomato Seeds',
    brand: 'AgroTech',
    category: 'seeds',
    price: 450,
    unit: '100g',
    image: 'https://organicbazar.net/cdn/shop/products/Untitled-design-2022-06-13T162951.003.jpg?v=1754654658',
    description: 'High-yielding hybrid tomato seeds with excellent disease resistance. Perfect for both greenhouse and open field cultivation.',
    rating: 4.8,
    stock: 150,
    verified: true
  },
  {
    id: '2',
    name: 'Organic Wheat Seeds - HD2967',
    brand: 'BioSeeds',
    category: 'seeds',
    price: 2800,
    unit: '50kg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoH3o5-IT7fJt8Jmozhh7pRu238CuS0zTJBA&s',
    description: 'Certified organic wheat seeds with high protein content and excellent milling quality.',
    rating: 4.7,
    stock: 75,
    verified: true
  },
  {
    id: '3',
    name: 'Hybrid Corn Seeds - NK6240',
    brand: 'Pioneer',
    category: 'seeds',
    price: 3200,
    unit: '10kg',
    image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg',
    description: 'High-performance hybrid corn seeds with excellent yield potential and drought tolerance.',
    rating: 4.9,
    stock: 120,
    verified: true
  },

  // Fertilizers
  {
    id: '4',
    name: 'NPK Complex Fertilizer 19:19:19',
    brand: 'Nutrien',
    category: 'fertilizers',
    price: 1850,
    unit: '50kg',
    image: 'https://images.pexels.com/photos/2132220/pexels-photo-2132220.jpeg',
    description: 'Balanced NPK fertilizer for all crops. Provides essential nutrients for healthy plant growth.',
    rating: 4.6,
    stock: 200,
    verified: true
  },
  {
    id: '5',
    name: 'Organic Vermicompost',
    brand: 'EcoFarm',
    category: 'fertilizers',
    price: 800,
    unit: '40kg',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREbIdjN0KV1C9NdADbdHKMvniVQl0UUlUFSQ&s',
    description: 'Premium quality vermicompost rich in organic matter and beneficial microorganisms.',
    rating: 4.8,
    stock: 180,
    verified: true
  },
  {
    id: '6',
    name: 'DAP Fertilizer',
    brand: 'IFFCO',
    category: 'fertilizers',
    price: 2400,
    unit: '50kg',
    image: 'https://images.pexels.com/photos/2749165/pexels-photo-2749165.jpeg',
    description: 'Diammonium phosphate fertilizer with high phosphorus content for root development.',
    rating: 4.5,
    stock: 160,
    verified: true
  },

  // Pesticides
  {
    id: '7',
    name: 'Neem Oil Concentrate',
    brand: 'BioNeem',
    category: 'pesticides',
    price: 650,
    unit: '1L',
    image: 'https://m.media-amazon.com/images/I/91vlZo010OL.jpg',
    description: 'Organic neem oil concentrate for natural pest and disease control. Safe for beneficial insects.',
    rating: 4.7,
    stock: 95,
    verified: true
  },
  {
    id: '8',
    name: 'Fungicide - Propiconazole 25% EC',
    brand: 'Syngenta',
    category: 'pesticides',
    price: 850,
    unit: '500ml',
    image: 'https://images.pexels.com/photos/1459839/pexels-photo-1459839.jpeg',
    description: 'Systemic fungicide for control of various fungal diseases in crops.',
    rating: 4.4,
    stock: 110,
    verified: true
  },
  {
    id: '9',
    name: 'Insecticide - Imidacloprid 17.8% SL',
    brand: 'Bayer',
    category: 'pesticides',
    price: 420,
    unit: '250ml',
    image: 'https://images.pexels.com/photos/2132225/pexels-photo-2132225.jpeg',
    description: 'Effective insecticide for control of sucking insects and thrips.',
    rating: 4.3,
    stock: 85,
    verified: true
  },

  // Additional products for variety
  {
    id: '10',
    name: 'Organic Potato Seeds',
    brand: 'AgriPure',
    category: 'seeds',
    price: 1200,
    unit: '10kg',
    image: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg',
    description: 'Certified organic potato seeds with high yield potential and excellent storage quality.',
    rating: 4.6,
    stock: 65,
    verified: true
  },
  {
    id: '11',
    name: 'Calcium Nitrate Fertilizer',
    brand: 'Yara',
    category: 'fertilizers',
    price: 1950,
    unit: '25kg',
    image: 'https://images.pexels.com/photos/169523/pexels-photo-169523.jpeg',
    description: 'Water-soluble calcium nitrate for improved fruit quality and plant strength.',
    rating: 4.7,
    stock: 140,
    verified: true
  },
  {
    id: '12',
    name: 'Herbicide - Glyphosate 41% SL',
    brand: 'Monsanto',
    category: 'pesticides',
    price: 580,
    unit: '1L',
    image: 'https://images.pexels.com/photos/2061057/pexels-photo-2061057.jpeg',
    description: 'Non-selective herbicide for effective weed control in various crops.',
    rating: 4.2,
    stock: 125,
    verified: true
  }
];