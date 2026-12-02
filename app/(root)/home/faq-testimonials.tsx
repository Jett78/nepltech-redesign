import StickyFaqTestimonials from "@/components/ui/sticky-faq-testimonials";
import { MESSAGES } from "@/constants/messages";
import { testimonialService } from "@/services/testimonial-service";
import { Testimonial } from "@/types/testimonial";

const FaqTestimonials = async () => {
  let testimonials: Testimonial[] = [];
  try {
    testimonials = await testimonialService.fetchAllTestimonial();
  } catch (error) {
    console.error(MESSAGES.TESTIMONIAL.ERROR, error);
    testimonials = [];
  }
  return <StickyFaqTestimonials testimonials={testimonials} />;
};

export default FaqTestimonials;
