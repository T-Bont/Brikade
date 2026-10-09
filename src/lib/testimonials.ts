export type Testimonial = {
  quote: string;
  name: string;
  detail?: string;
};

/** Add real customer reviews here. The Testimonials section stays hidden while empty. */
export const testimonials: Testimonial[] = [];
