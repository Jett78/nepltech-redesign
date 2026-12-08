"use client";
import { mergeSiteSetting } from "@/constants/site-defaults";
import { siteSettingService } from "@/services/site-setting-service";
import { SiteSetting } from "@/types/site-setting";
import useSWR from "swr";

const fetchSetting = async (): Promise<SiteSetting> => {
  const setting = await siteSettingService.fetchSiteSetting();
  return mergeSiteSetting(setting);
};

/** Client-side company profile; falls back to the built-in defaults. */
export function useSiteSetting() {
  const { data } = useSWR(["site-setting"], fetchSetting, {
    revalidateOnFocus: false,
  });

  return { setting: data ?? mergeSiteSetting(null) };
}
