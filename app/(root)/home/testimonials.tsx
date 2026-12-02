import TestimonialStagger from "@/components/sliders/testimonial-stagger";
import { MESSAGES } from "@/constants/messages";
import { testimonialService } from "@/services/testimonial-service";
import { Testimonial } from "@/types/testimonial";

const Testimonials = async () => {
  let testimonial: Testimonial[] = [];
  try {
    testimonial = await testimonialService.fetchAllTestimonial();
  } catch (error) {
    console.error(MESSAGES.TESTIMONIAL.ERROR, error);
    testimonial = [];
  }
  return (
    <div className="max-w-7xl xl:mx-auto mx-4">
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
          What Our {""}
          <span className="text-primarymain  ">Clients</span> Have to Say
        </h2>
        <p className=" mt-2 font-medium text-lighttext text-center text-xs">
          Hear from some of our satisfied clients who have been experienced
        </p>
      </div>

      <TestimonialStagger testimonial={testimonial} />
    </div>
  );
};

export default Testimonials;
