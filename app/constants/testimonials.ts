export type ReviewService =
  | "encapsulation"
  | "waterproofing"
  | "drainage"
  | "structural"
  | "mold"
  | "insulation"
  | "vapor-barrier";

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  stars: number;
  text: string;
  initial: string;
  services: ReviewService[];
}

export const reviewServiceFilters: ReadonlyArray<{
  id: ReviewService | "all";
  label: string;
}> = [
  { id: "all", label: "" },
  { id: "encapsulation", label: "" },
  { id: "waterproofing", label: "" },
  { id: "drainage", label: "" },
  { id: "structural", label: "" },
  { id: "mold", label: "" },
  { id: "insulation", label: "" },
  { id: "vapor-barrier", label: "" },
] as const;

export const testimonials: Testimonial[] = [];

/** First three testimonials shown on the home page. */
export const featuredTestimonials = testimonials.slice(0, 3);
