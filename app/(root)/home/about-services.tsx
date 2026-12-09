import PrimaryButton from "@/components/button/primary-button";
import StickyScroll, { StickyScrollBlock } from "@/components/ui/sticky-scroll";
import { Icon } from "@iconify/react";
import { Award, CheckCircle2 } from "lucide-react";
import React from "react";
import { serviceService } from "@/services/service-service";
import { ServiceItem } from "@/types/service";

const highlights = [
  "Web & Mobile App Development",
  "Cloud Solutions",
  "AI Integration",
  "Digital Transformation Consulting",
];

const chipShell =
  "flex items-center gap-3 rounded-2xl border border-secondarymain/10 bg-white px-4 py-3 shadow-[0_18px_44px_rgba(8,42,92,0.16)]";

const aboutBlock: StickyScrollBlock = {
  eyebrow: "About Us",
  title: (
    <>
      Building Digital <span className="text-gray-800">Solutions</span> That
      Matter
    </>
  ),
  image:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
  imageAlt: "Nepal Tech Innovations team at work",
  chip: (
    <span className={chipShell}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-primarymain/10 text-gray-800">
        <Award className="h-5 w-5" />
      </span>
      <span>
        <span className="block text-sm font-bold leading-tight text-gray-800">
          4+ Years
        </span>
        <span className="block text-xs text-zinc-500">
          of Operation in Nepal
        </span>
      </span>
    </span>
  ),
  body: (
    <div>
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        At Nepal Tech , we are a team of innovators, strategists, and
        problem-solvers dedicated to transforming ideas into powerful digital
        solutions. Founded with a passion for technology and creativity, we
        specialize in delivering high-quality IT services that empower
        businesses to grow in the digital era. From web and mobile app
        development to cloud solutions, AI integration, and digital
        transformation consulting, we craft tailored solutions that combine
        innovation with functionality.
      </p>
      <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-center gap-2.5 text-sm font-semibold text-gray-800"
          >
            <CheckCircle2 className="h-5 w-5 flex-none text-gray-800" />
            {item}
          </li>
        ))}
      </ul>
      <div className="pt-7">
        <PrimaryButton title="Know More" href="/about" />
      </div>
      <p className="mt-10 hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-zinc-400 lg:flex">
        Keep scrolling — our services
        <span className="inline-block animate-bounce">↓</span>
      </p>
    </div>
  ),
};

// Icon, colour and fallback photo per service, matched by title keyword —
// used when a dashboard service has no cover image of its own.
const SERVICE_STYLE: {
  match: string[];
  icon: string;
  color: string;
  image: string;
}[] = [
  {
    match: ["web"],
    icon: "streamline-plump:web",
    color: "#2ec6ec85",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1170&auto=format&fit=crop",
  },
  {
    match: ["mobile", "app"],
    icon: "radix-icons:mobile",
    color: "#88f02d8d",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1170&auto=format&fit=crop",
  },
  {
    match: ["market", "seo", "digital"],
    icon: "fluent-mdl2:market",
    color: "#ee2ef58a",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1170&auto=format&fit=crop",
  },
  {
    match: ["design", "graphic", "brand"],
    icon: "iconoir:design-nib",
    color: "#f5c918e2",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1170&auto=format&fit=crop",
  },
];

function styleFor(title: string) {
  const lower = title.toLowerCase();
  return (
    SERVICE_STYLE.find((entry) =>
      entry.match.some((keyword) => lower.includes(keyword))
    ) ?? SERVICE_STYLE[0]
  );
}

/** "Mobile App Development" → Mobile App <span>Development</span> */
function styledTitle(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return <>{title}</>;
  const last = words[words.length - 1];
  const rest = words.slice(0, -1).join(" ");
  return (
    <>
      {rest} <span className="text-gray-800">{last}</span>
    </>
  );
}

function serviceBlock(service: ServiceItem): StickyScrollBlock {
  const style = styleFor(service.title);
  return {
    eyebrow: "Our Services",
    title: styledTitle(service.title),
    image: service.coverImage || style.image,
    imageAlt: service.title,
    chip: (
      <span className={chipShell}>
        <span
          className="grid h-10 w-10 place-items-center rounded-xl text-white"
          style={{ backgroundColor: style.color }}
        >
          <Icon icon={style.icon} width="20" height="20" />
        </span>
        <span className="text-sm font-bold text-gray-800">{service.title}</span>
      </span>
    ),
    body: (
      <p className="text-sm font-medium leading-[1.8] text-lighttext sm:text-base">
        {service.description}
      </p>
    ),
  };
}

// Built-in fallback (with the longer homepage copy) until services exist
// in the dashboard.
const FALLBACK_SERVICES: ServiceItem[] = [
  {
    title: "Web Development",
    description:
      "We offer a wide range of web development services, including website design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs. From business websites and e-commerce stores to custom web applications, we build fast, secure and mobile-friendly products with clean, modern code.",
  },
  {
    title: "Mobile App Development",
    description:
      "We offer mobile app development services, including app design, development, and maintenance. Our team of experienced developers is dedicated to providing high-quality work that meets your needs. We design and develop intuitive Android and iOS apps that your customers will love to use every day. From the first wireframe to publishing on the Play Store and App Store, we handle the complete journey for you.",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer digital marketing services, including SEO, PPC, social media marketing, and content creation. Our team of experienced marketers is dedicated to providing high-quality work that meets your needs. We help your brand get found by the right people at the right time, turning visitors into loyal customers. With data-driven campaigns and clear monthly reporting, you always know exactly what your budget is doing.",
  },
  {
    title: "Graphic Design",
    description:
      "Elevate your brand with our graphic design service, delivering captivating visuals that leave a lasting impression on your audience. From stunning logos and eye-catching social media graphics to professional marketing materials. Our designers blend creativity with strategy, so every visual not only looks beautiful but also speaks your brand's language. We design for both digital and print — from business cards and brochures to complete brand identity packages.",
  },
];

async function getServiceBlocks(): Promise<StickyScrollBlock[]> {
  try {
    const services = await serviceService.fetchAllServices();
    if (services && services.length > 0) {
      return services.map(serviceBlock);
    }
  } catch {
    // API unavailable — fall through to the built-in list.
  }
  return FALLBACK_SERVICES.map(serviceBlock);
}

const AboutServices = async () => {
  const serviceBlocks = await getServiceBlocks();

  return (
    <section id="next-section" className="mx-4 max-w-7xl xl:mx-auto">
      <StickyScroll blocks={[aboutBlock, ...serviceBlocks]} />
    </section>
  );
};

export default AboutServices;
