import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";
import { getSiteAssetFlags } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Abhishek Kumar for 2027 software engineering, full-stack, cloud/DevOps, systems/C++, or AI/ML internships and full-time roles.",
};

export default function ContactPage() {
  const { hasResume } = getSiteAssetFlags();
  return <ContactClient hasResume={hasResume} />;
}
