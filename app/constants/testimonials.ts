export interface Testimonial {
  id: string;
  name: string;
  title: string;
  business: string;
  rating: number;
  text: string;
  imageUrl?: string;
}

export const testimonials: Testimonial[] = [];
