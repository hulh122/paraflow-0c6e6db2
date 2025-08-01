// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Labubu app specific types
export interface LabubuItem {
  id: string;
  name: string;
  rarity: 'common' | 'rare' | 'limited' | 'special';
  probability: number;
  image: string;
  color: string;
}

export interface DrawBoxSeries {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  items: LabubuItem[];
}

export interface DrawResult {
  item: LabubuItem;
  timestamp: Date;
}