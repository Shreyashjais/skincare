
export interface IBlog {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  author: string;
  thumbnail: string;
  coverImage: string;
  publishedAt: string;
  readTime: number;
  isFeatured: boolean;
  isPublished: boolean;
  content: string;
}
