export interface Photo {
  id: string;
  title: string;
  url: string;
  author: string;
  likes: number;
  likedBy: string[];
}