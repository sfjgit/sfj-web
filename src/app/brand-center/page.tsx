import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { canonical } from "@/config/site";
import BrandCenter from "./_components/BrandCenter";

// The brand center design is set in Montserrat; scoped to this page only.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brand Center | SFJ Logos, Templates & Guidelines",
  description:
    "Download SFJ Business Solutions logos, brand colours, social media kit and co-branding rules, with guidance for using the SFJ brand correctly.",
  openGraph: {
    title: "Brand Center | SFJ Logos, Templates & Guidelines",
    description:
      "Download SFJ Business Solutions logos, brand colours, social media kit and co-branding rules, with guidance for using the SFJ brand correctly.",
    url: canonical("/brand-center"),
    type: "website",
  },
  alternates: { canonical: canonical("/brand-center") },
};

export default function BrandCenterPage() {
  return (
    <div className={montserrat.className}>
      <BrandCenter />
    </div>
  );
}
