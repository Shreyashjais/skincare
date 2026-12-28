import type { Metadata } from "next";
import Commitments from "@/components/about/commitments";
import OurStory from "@/components/about/ourStory";
import BrandPhilosophy from "@/components/landingPage/brandingPhilosophy";

export const metadata: Metadata = { title: "About Us | Skincare" };

export default function AboutPage() {
  return (
    <>
      <OurStory />
      <Commitments />
      <BrandPhilosophy/>
    </>
  );
}