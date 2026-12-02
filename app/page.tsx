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

import { HomeFaq } from "@/components/sections/HomeFaq";
import { LatestBlog } from "@/components/sections/LatestBlog";
import { getLatestPosts } from "@/lib/blog";

export default async function HomePage() {
  const posts = await getLatestPosts(8).catch(() => []);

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
      <LatestBlog posts={posts} />
      <HomeFaq />
      <LetsWorkTogether />
      <LeadCapturePopup />
    </>
  );
}