import type { Metadata } from "next";
import { AboutTabs } from "@/components/about/AboutTabs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, technical stack, and 5-stage engineering approach of Ayoola Samuel, a full-stack software developer based in Nigeria.",
};

export default function AboutPage() {
  return <AboutTabs />;
}
