
export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  type: 'physical' | 'digital';
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  images: string[];
  stockStatus: 'In Stock' | 'Out of Stock' | 'Digital Download';
  sku: string;
  tags: string[];
  description: string;
  additionalInfo?: {
    weight?: string;
    dimensions?: string;
    format?: string;
    pages?: string;
    language?: string;
  };
}
