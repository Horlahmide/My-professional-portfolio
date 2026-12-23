import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ayoola Samuel for software developer roles, startup collaborations, or custom web application projects.",
};

export default function ContactPage() {
  return <ContactView />;
}
