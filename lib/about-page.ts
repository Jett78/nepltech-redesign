import { API_ROUTES } from "@/constants/apiRoutes";
import { mergeAboutPage } from "@/constants/about-defaults";
import { AboutPageContent } from "@/types/about-page";

/** Server-side fetch of the About page content with static fallbacks. */
export async function getAboutPage(): Promise<AboutPageContent> {
  const raw = await getRawAboutPage();
  return mergeAboutPage(raw);
}

/** The saved About page row only (null when nothing was saved yet). */
export async function getRawAboutPage(): Promise<Partial<AboutPageContent> | null> {
  try {
    const res = await fetch(API_ROUTES.ABOUT_PAGE.FETCH_ABOUT_PAGE, {
      next: { revalidate: 120, tags: ["about-content"] },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (data?.aboutPage as Partial<AboutPageContent>) ?? null;
  } catch {
    return null;
  }
}
