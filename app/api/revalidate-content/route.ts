import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

/** Called after dashboard content saves so public pages update immediately. */
export async function POST() {
  revalidateTag("about-content");
  revalidateTag("site-setting");
  return NextResponse.json({ revalidated: true });
}
