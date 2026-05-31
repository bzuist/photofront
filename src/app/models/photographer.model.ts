export interface PhotographerDto {
  id: number;
  userId: number;
  userEmail: string;
  userName: string;
  city: string;
  description: string;
  price: number;
  services: string[];
  portfolioImages: string[];
}
export interface Page<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number;
}