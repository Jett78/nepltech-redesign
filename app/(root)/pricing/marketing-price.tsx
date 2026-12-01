"use client";

import NoData from "@/app/dashboard/no-data";
import { usePricingFormActions } from "@/context/pricingFormContext";
import { Pricing } from "@/types/pricing";
import PricingForm from "./pricing-form";
import { pricingService } from "@/services/pricing-service";
import { MESSAGES } from "@/constants/messages";
import { useEffect, useMemo, useState } from "react";
import { PricingSkeleton } from "./pricing-skeleton";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  Globe,
  Headphones,
  ListPlus,
  Megaphone,
  MessageCircle,
  Package,
  Palette,
  RefreshCw,
  Smartphone,
  Users,
  X,
} from "lucide-react";

const VISIBLE_FEATURES = 6;

const categoryIcon = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes("market")) return Megaphone;
  if (c.includes("web") || c.includes("develop")) return Globe;
  if (c.includes("app") || c.includes("mobile")) return Smartphone;
  if (c.includes("design") || c.includes("graphic")) return Palette;
  return Package;
};

const priceSuffix = (category: string) => {
  const c = category.toLowerCase();
  if (c.includes("web") || c.includes("develop") || c.includes("wordpress"))
    return "one-time";
  return "/month";
};

const PlanCard = ({
  plan,
  ribbon,
  onChoose,
}: {
  plan: Pricing;
  ribbon: "popular" | "best-value" | null;
  onChoose: (plan: Pricing) => void;
}) => {
  const [expanded, setExpanded] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    if (!detailsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [detailsOpen]);
  const Icon = categoryIcon(plan.serviceCategory);
  const discounted = plan.discountedPrice ?? null;
  const hasDiscount = discounted !== null && discounted < plan.price;
  const displayPrice = hasDiscount ? (discounted as number) : plan.price;
  const savePercent = hasDiscount
    ? Math.round((1 - (discounted as number) / plan.price) * 100)
    : 0;
  const hiddenCount = Math.max(0, plan.features.length - VISIBLE_FEATURES);
  const visibleFeatures = expanded
    ? plan.features
    : plan.features.slice(0, VISIBLE_FEATURES);

  const meta = [
    { icon: Clock, label: "Delivery", value: plan.delivery },
    { icon: RefreshCw, label: "Revisions", value: plan.revision },
    { icon: Headphones, label: "Support", value: plan.support },
  ].filter((row) => row.value);

  return (
    <div
      className={`group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-white to-[#F8FBFF] p-7 shadow-[0_10px_36px_-14px_rgba(22,75,159,0.22)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-14px_rgba(22,75,159,0.32)] ${
        ribbon === "popular"
          ? "border-2 border-secondarymain"
          : "border border-secondarymain/15"
      }`}
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-secondarymain via-[#3E7CB1] to-primarymain" />
      {ribbon === "popular" && (
        <span className="absolute left-7 top-4 rounded-full bg-gradient-to-r from-secondarymain to-[#0B2E5C] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-md shadow-secondarymain/30">
          Most Popular
        </span>
      )}
      {ribbon === "best-value" && (
        <span className="absolute left-7 top-4 rounded-full border-[1.5px] border-primarymain bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primarymain shadow-sm">
          Best Value
        </span>
      )}

      <div className={`mb-4 flex items-center gap-3 ${ribbon ? "mt-8" : ""}`}>
        <span
          className={`grid h-11 w-11 place-items-center rounded-xl ${
            ribbon === "popular"
              ? "bg-gradient-to-br from-secondarymain to-[#0B2E5C] text-white shadow-md shadow-secondarymain/30"
              : "bg-secondarymain/10 text-secondarymain"
          }`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
          {plan.serviceCategory}
        </span>
      </div>

      <h3 className="text-xl font-bold text-[#0B2E5C]">{plan.name}</h3>
      <p className="mb-5 mt-2 min-h-11 text-sm text-zinc-500">
        {plan.description}
      </p>

      <div className="flex min-h-7 items-center gap-2.5">
        {hasDiscount && (
          <>
            <span className="text-sm font-semibold text-[#B0564F] line-through">
              NPR {plan.price.toLocaleString()}
            </span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
              Save {savePercent}%
            </span>
          </>
        )}
      </div>
      <p className="mt-1 flex items-baseline gap-2 text-[#0B2E5C]">
        <span className="text-sm font-bold uppercase tracking-wide text-secondarymain">
          NPR
        </span>
        <span className="text-[2.1rem] font-extrabold leading-none tracking-tight">
          {displayPrice.toLocaleString()}
        </span>
        <span className="text-sm font-medium text-zinc-500">
          {priceSuffix(plan.serviceCategory)}
        </span>
      </p>

      {meta.length > 0 && (
        <div className="mt-5 grid gap-2.5 rounded-2xl bg-[#F2F7F9] px-4 py-4">
          {meta.map((row) => (
            <div key={row.label} className="flex items-center gap-2.5 text-sm">
              <row.icon className="h-4 w-4 flex-none text-secondarymain" />
              <span className="w-20 flex-none text-zinc-500">{row.label}</span>
              <span className="font-bold text-zinc-800">{row.value}</span>
            </div>
          ))}
        </div>
      )}

      <p className="mb-3.5 mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#0B2E5C]">
        What&apos;s Included
      </p>
      <ul className="grid gap-2.5">
        {visibleFeatures.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-700">
            <span
              className={`mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full ${
                ribbon === "popular"
                  ? "bg-secondarymain text-white"
                  : "bg-secondarymain/10 text-secondarymain"
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3.5} />
            </span>
            <span>{feature.title}</span>
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && !expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="mt-3.5 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-bold text-secondarymain hover:text-primarymain"
        >
          <ListPlus className="h-4 w-4" />+ {hiddenCount} more features
        </button>
      )}

      <div className="mt-auto pt-7">
        <button
          onClick={() => onChoose(plan)}
          className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl py-3.5 text-[15px] font-bold text-white shadow-md transition ${
            ribbon === "popular"
              ? "bg-gradient-to-r from-[#0B2E5C] to-secondarymain shadow-secondarymain/30 hover:from-primarymain hover:to-[#A5121D]"
              : "bg-gradient-to-r from-secondarymain to-[#0B2E5C] shadow-secondarymain/25 hover:from-primarymain hover:to-[#A5121D]"
          }`}
        >
          Choose Plan <ArrowRight className="h-4 w-4" />
        </button>
        <div className="mt-2.5 flex gap-2.5">
          <button
            onClick={() => setDetailsOpen(true)}
            className="flex-1 cursor-pointer rounded-xl border border-secondarymain/20 bg-white py-3 text-sm font-semibold text-zinc-800 transition hover:border-secondarymain hover:text-secondarymain"
          >
            View full details
          </button>
          <Link
            href="https://wa.me/9703808520"
            target="_blank"
            aria-label="Chat on WhatsApp"
            className="grid w-12 flex-none place-items-center rounded-xl border-[1.5px] border-emerald-200 bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100"
          >
            <MessageCircle className="h-5 w-5" />
          </Link>
        </div>
      </div>
      <AnimatePresence>
        {detailsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailsOpen(false)}
            className="fixed inset-0 z-50 grid cursor-pointer place-items-center bg-slate-900/30 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl cursor-default overflow-y-auto rounded-[1.6rem] bg-white p-7 shadow-2xl sm:p-9"
            >
              <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-secondarymain via-[#3E7CB1] to-primarymain" />
              <button
                onClick={() => setDetailsOpen(false)}
                aria-label="Close details"
                className="absolute right-4 top-4 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-primarymain hover:text-white"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-secondarymain to-[#0B2E5C] text-white shadow-md shadow-secondarymain/30">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                  {plan.serviceCategory}
                  {ribbon === "popular" && (
                    <span className="text-secondarymain"> · Most Popular</span>
                  )}
                  {ribbon === "best-value" && (
                    <span className="text-secondarymain"> · Best Value</span>
                  )}
                </span>
              </div>

              <h3 className="pr-10 text-2xl font-bold text-[#0B2E5C] sm:text-3xl">
                {plan.name}
              </h3>
              <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>
              {plan.idealFor && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border-l-4 border-primarymain bg-gradient-to-r from-primarymain/5 to-secondarymain/5 px-4 py-3.5">
                  <Users className="mt-0.5 h-5 w-5 flex-none text-secondarymain" />
                  <p className="text-sm text-zinc-600">
                    <span className="font-bold text-[#0B2E5C]">
                      Ideal for:{" "}
                    </span>
                    {plan.idealFor}
                  </p>
                </div>
              )}
              <div className="mt-6 border-t border-zinc-100" />

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-zinc-400">
                {priceSuffix(plan.serviceCategory) === "one-time"
                  ? "Starting at"
                  : "Per month"}
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                {hasDiscount && (
                  <>
                    <span className="text-sm font-semibold text-[#B0564F] line-through">
                      NPR {plan.price.toLocaleString()}
                    </span>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
                      Save {savePercent}%
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1 text-[2rem] font-extrabold leading-tight text-[#0B2E5C]">
                NPR {displayPrice.toLocaleString()}
                <span className="ml-2 text-sm font-medium text-zinc-500">
                  {priceSuffix(plan.serviceCategory)}
                </span>
              </p>

              {meta.length > 0 && (
                <div className="mt-6 grid gap-4 rounded-2xl bg-[#F2F7F9] px-5 py-5 sm:grid-cols-3">
                  {meta.map((row) => (
                    <div key={row.label} className="flex items-start gap-3">
                      <row.icon className="mt-0.5 h-5 w-5 flex-none text-secondarymain" />
                      <div>
                        <p className="text-sm text-zinc-500">{row.label}</p>
                        <p className="font-bold text-zinc-800">{row.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {plan.longDescription && (
                <p className="mt-6 text-[15px] leading-relaxed text-zinc-600">
                  {plan.longDescription}
                </p>
              )}

              <p className="mb-3.5 mt-7 text-base font-bold text-[#0B2E5C]">
                What&apos;s Included{" "}
                <span className="font-medium text-zinc-400">
                  ({plan.features.length})
                </span>
              </p>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-700"
                  >
                    <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-secondarymain text-white">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    <span>{feature.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex gap-3 border-t border-zinc-100 pt-6">
                <button
                  onClick={() => {
                    setDetailsOpen(false);
                    onChoose(plan);
                  }}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-secondarymain to-[#0B2E5C] py-3.5 text-[15px] font-bold text-white shadow-md shadow-secondarymain/30 transition hover:from-primarymain hover:to-[#A5121D]"
                >
                  Choose Plan <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="https://wa.me/9703808520"
                  target="_blank"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border-[1.5px] border-emerald-300 bg-white py-3.5 text-[15px] font-bold text-emerald-600 transition hover:bg-emerald-50"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

};

const CompareTable = ({
  plans,
  popularId,
  bestValueId,
  onChoose,
}: {
  plans: Pricing[];
  popularId?: string;
  bestValueId?: string;
  onChoose: (plan: Pricing) => void;
}) => {
  if (plans.length < 2) return null;

  const offerPrice = (plan: Pricing) =>
    plan.discountedPrice != null && plan.discountedPrice < plan.price
      ? plan.discountedPrice
      : plan.price;

  const rows: {
    label: string;
    render: (plan: Pricing) => React.ReactNode;
  }[] = [
    {
      label: "Offer price",
      render: (plan) => (
        <span className="font-bold text-[#0B2E5C]">
          NPR {offerPrice(plan).toLocaleString()}
          <span className="ml-1 text-xs font-medium text-zinc-500">
            {priceSuffix(plan.serviceCategory)}
          </span>
        </span>
      ),
    },
    {
      label: "Regular price",
      render: (plan) =>
        plan.discountedPrice != null && plan.discountedPrice < plan.price ? (
          <span className="text-[#B0564F] line-through">
            NPR {plan.price.toLocaleString()}
          </span>
        ) : (
          <span className="text-zinc-400">—</span>
        ),
    },
    {
      label: "Delivery",
      render: (plan) => plan.delivery || <span className="text-zinc-400">—</span>,
    },
    {
      label: "Revisions",
      render: (plan) => plan.revision || <span className="text-zinc-400">—</span>,
    },
    {
      label: "Support",
      render: (plan) => plan.support || <span className="text-zinc-400">—</span>,
    },
    {
      label: "Features included",
      render: (plan) => `${plan.features.length} features`,
    },
  ];

  return (
    <div className="mt-20">
      <div className="text-center">
        <h3 className="text-2xl font-extrabold text-[#0B2E5C] sm:text-3xl">
          Compare Packages <span className="text-primarymain">at a Glance</span>
        </h3>
        <p className="mt-2 text-sm text-zinc-500">
          See how the packages stack up side by side.
        </p>
      </div>

      <div className="mt-9 overflow-x-auto rounded-[1.4rem] border border-secondarymain/15 bg-white">
        <table className="w-full min-w-160 border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-secondarymain/10 bg-gradient-to-r from-[#0B2E5C] to-secondarymain text-white">
              <th className="px-5 py-4 font-semibold text-white/70">Package</th>
              {plans.map((plan) => (
                <th key={plan.id ?? plan.name} className="min-w-44 px-5 py-4">
                  {plan.id != null && plan.id === popularId && (
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Most Popular
                    </span>
                  )}
                  {plan.id != null && plan.id === bestValueId && (
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-white/70">
                      Best Value
                    </span>
                  )}
                  <span className="text-[15px] font-bold text-white">
                    {plan.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-zinc-100 transition last:border-0 hover:bg-[#F4F8FE]/70"
              >
                <td className="px-5 py-3.5 font-semibold text-zinc-500">
                  {row.label}
                </td>
                {plans.map((plan) => (
                  <td
                    key={plan.id ?? plan.name}
                    className={`px-5 py-3.5 text-zinc-700 ${
                      plan.id != null && plan.id === popularId
                        ? "bg-secondarymain/5"
                        : ""
                    }`}
                  >
                    {row.render(plan)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-5 py-4" />
              {plans.map((plan) => (
                <td
                  key={plan.id ?? plan.name}
                  className={`px-5 py-4 ${
                    plan.id != null && plan.id === popularId
                      ? "bg-secondarymain/5"
                      : ""
                  }`}
                >
                  <button
                    onClick={() => onChoose(plan)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-gradient-to-r from-secondarymain to-[#0B2E5C] px-4 py-2 text-[13px] font-bold text-white transition hover:from-primarymain hover:to-[#A5121D]"
                  >
                    Choose Plan <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MarketingPrice = () => {
  const [pricing, setPricing] = useState<Pricing[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const setPricingFormState = usePricingFormActions();

  const getPricingData = async () => {
    try {
      setLoading(true);
      const res = await pricingService.fetchAllPackages();
      const activePricingList: Pricing[] =
        res.filter((pkg: Pricing) => pkg.isActive === true) || [];
      setPricing(activePricingList);
    } catch (error) {
      console.error(MESSAGES.PACKAGE.ERROR, error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPricingData();
  }, []);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    pricing.forEach((pkg) => {
      counts.set(pkg.serviceCategory, (counts.get(pkg.serviceCategory) ?? 0) + 1);
    });
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, [pricing]);

  const bestValueId = useMemo(
    () =>
      pricing.find(
        (pkg) =>
          pkg.discountedPrice != null && pkg.discountedPrice < pkg.price
      )?.id,
    [pricing]
  );

  const ribbonFor = (plan: Pricing): "popular" | "best-value" | null => {
    if (plan.id == null) return null;
    if (plan.id === popularId) return "popular";
    if (plan.id === bestValueId) return "best-value";
    return null;
  };

  const popularId = useMemo(() => {
    if (categories.length === 0) return undefined;
    const largest = categories.reduce((a, b) => (b.count > a.count ? b : a));
    const group = pricing.filter(
      (pkg) => pkg.serviceCategory === largest.name
    );
    return group[Math.floor(group.length / 2)]?.id;
  }, [pricing, categories]);

  const visiblePricing =
    activeCategory === "all"
      ? pricing
      : pricing.filter((pkg) => pkg.serviceCategory === activeCategory);

  const handleChoose = (plan: Pricing) => {
    setPricingFormState(true);
    localStorage.setItem(
      "choosed_plan",
      JSON.stringify({
        id: plan.id,
        name: plan.name,
      })
    );
  };

  if (loading) return <PricingSkeleton />;
  return (
    <div className="w-full">
      {pricing.length > 0 ? (
        <>
          <div className="mb-12 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-secondarymain/15 bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(22,75,159,0.25)]">
              <button
                onClick={() => setActiveCategory("all")}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  activeCategory === "all"
                    ? "bg-gradient-to-r from-secondarymain to-[#0B2E5C] text-white shadow-md shadow-secondarymain/30"
                    : "text-zinc-800 hover:text-secondarymain"
                }`}
              >
                All Packages
                <span className="ml-1.5 opacity-70">{pricing.length}</span>
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    activeCategory === cat.name
                      ? "bg-gradient-to-r from-secondarymain to-[#0B2E5C] text-white shadow-md shadow-secondarymain/30"
                      : "text-zinc-800 hover:text-secondarymain"
                  }`}
                >
                  {cat.name}
                  <span className="ml-1.5 opacity-70">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-stretch justify-center gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePricing.map((plan) => (
              <PlanCard
                key={plan.id ?? plan.name}
                plan={plan}
                ribbon={ribbonFor(plan)}
                onChoose={handleChoose}
              />
            ))}
          </div>

          <CompareTable
            plans={visiblePricing}
            popularId={popularId}
            bestValueId={bestValueId}
            onChoose={handleChoose}
          />

          <p className="mt-11 text-center text-sm text-zinc-500">
            All prices are in Nepalese Rupees (NPR). Prices may vary depending
            on the scope of work and complexity of the project.
          </p>
        </>
      ) : (
        <NoData />
      )}
      <PricingForm />
    </div>
  );
};

export default MarketingPrice;
