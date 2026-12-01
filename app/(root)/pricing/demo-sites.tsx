import { MESSAGES } from "@/constants/messages";
import { demoSiteService } from "@/services/demo-site-service";
import { DemoSite } from "@/types/demo-site";
import { Icon } from "@iconify/react/dist/iconify.js";
import Image from "next/image";
import Link from "next/link";

const getHost = (link?: string) => {
  if (!link) return "";
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const formatCategory = (value?: string) =>
  value
    ? value
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "";

const DemoSites = async () => {
  let demoSites: DemoSite[] = [];
  try {
    const res = await demoSiteService.fetchAllDemoSite();
    demoSites = (res || [])
      .filter((site: DemoSite) => site.isPublished)
      .sort(
        (a: DemoSite, b: DemoSite) => Number(a.order) - Number(b.order)
      );
  } catch (error) {
    console.error(MESSAGES.DEMO_SITES.ERROR, error);
    demoSites = [];
  }

  if (demoSites.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="flex flex-col items-center text-center">
        <span className="rounded-full bg-secondarymain/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.22em] text-secondarymain">
          See It Live
        </span>
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B2E5C] sm:text-4xl">
          Explore Our <span className="text-primarymain">Demo Websites</span>
        </h2>
        <span className="mt-5 flex gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-secondarymain" />
          <span className="h-1.5 w-5 rounded-full bg-primarymain" />
        </span>
        <p className="mt-4 max-w-2xl text-sm text-zinc-500">
          Click through real, working sample sites for different kinds of
          businesses — then get one built for yours.
        </p>
      </div>

      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {demoSites.map((site) => (
          <Link
            key={site.id ?? site.title}
            href={site.projectLink || "#"}
            target={site.projectLink ? "_blank" : undefined}
            className="group block h-full"
          >
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-secondarymain/15 bg-white transition duration-300 group-hover:-translate-y-1.5 group-hover:border-secondarymain/40">
              {/* browser chrome bar */}
              <div className="flex items-center gap-3 border-b border-zinc-100 bg-[#F4F8FE] px-4 py-2.5">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-primarymain/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                </span>
                <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-500">
                  <Icon
                    icon="material-symbols:lock-outline"
                    width="12"
                    height="12"
                    className="flex-none text-emerald-600"
                  />
                  <span className="truncate">
                    {getHost(site.projectLink) || "demo site"}
                  </span>
                </span>
              </div>

              <figure className="relative overflow-hidden">
                <Image
                  src={site.imageUrl}
                  alt={site.title}
                  width={1000}
                  height={700}
                  loading="lazy"
                  className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </figure>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-base font-bold text-[#0B2E5C] transition group-hover:text-secondarymain">
                    {site.title}
                  </h3>
                  {(site.category || site.projectCategory) && (
                    <span className="flex-none rounded-md bg-secondarymain/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-secondarymain">
                      {site.category || formatCategory(site.projectCategory)}
                    </span>
                  )}
                </div>
                {site.description && (
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                    {site.description}
                  </p>
                )}
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {formatCategory(site.projectCategory)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-secondarymain px-4 py-2 text-xs font-bold text-white transition group-hover:bg-primarymain">
                    Visit Demo
                    <Icon icon="mynaui:arrow-up-right" width="15" height="15" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default DemoSites;
