
import { Product, Testimonial, BlogArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Silk Essence Cleanser',
    category: 'Cleanse',
    price: '$32.00',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    benefits: 'Gently removes impurities while maintaining skin moisture.'
  },
  {
    id: '2',
    name: 'Dewy Morning Serum',
    category: 'Hydrate',
    price: '$48.00',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
    benefits: 'Hyaluronic acid complex for a plump, radiant glow.'
  },
  {
    id: '3',
    name: 'Moonlight Recovery Balm',
    category: 'Treat',
    price: '$54.00',
    image: 'https://images.unsplash.com/photo-1570172619380-21c67ec8d339?auto=format&fit=crop&q=80&w=800',
    benefits: 'Deep overnight repair with peptides and antioxidants.'
  },
  {
    id: '4',
    name: 'Golden Petal Face Oil',
    category: 'Nourish',
    price: '$42.00',
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800',
    benefits: 'Botanical oils to lock in hydration and soften texture.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    user: 'Elena Rivers',
    role: 'Wellness Blogger',
    quote: "Glowleaf transformed my morning routine into a meditative ritual. My skin has never looked more vibrant.",
    avatar: 'https://i.pravatar.cc/150?u=elena'
  },
  {
    id: '2',
    user: 'Marcus Chen',
    role: 'Photographer',
    quote: "The personalized plan actually works. Simple, clean, and effective. No more guesswork.",
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  },
  {
    id: '3',
    user: 'Sarah Jenkins',
    role: 'Aesthetician',
    quote: "The ingredients are top-notch. I recommend these formulas to all my clients seeking clean beauty.",
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];

export const ARTICLES: BlogArticle[] = [
  {
    id: '1',
    title: 'The Science of Hydration',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Evening Rituals for Better Sleep',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    readTime: '4 min read'
  },
  {
    id: '3',
    title: 'Understanding Vitamin C',
    category: 'Ingredients',
    image: 'https://images.unsplash.com/photo-1598440494896-20b319423367?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read'
  }
];
