import { Hero } from "@/components/sections/Hero";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Awards } from "@/components/sections/Awards";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { ShowreelScroll } from "@/components/sections/ShowreelScroll";
import { LetsWorkTogether } from "@/components/ui/lets-work-section";
import { LeadCapturePopup } from "@/components/ui/LeadCapturePopup";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <WhatWeDo />
      <Awards />
      <Process />
      <About />
      <Testimonials backgroundClass="bg-paper" />
      <ShowreelScroll />
      <LetsWorkTogether />
      <LeadCapturePopup />
    </>
  );
}