import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import styles from "./HomeFaq.module.css";

const questions = [
  {
    question: "How can you help my business get more customers online?",
    answer:
      "We create tailored digital strategies that combine SEO, paid advertising, social media, and content marketing. By targeting the right audience and optimizing every channel, we attract qualified leads and convert them into loyal customers.",
  },
  {
    question: "Which digital marketing service should I start with first?",
    answer:
      "It depends on your business goals. If you want immediate traffic, SEM/paid campaigns work fast. For sustainable growth, SEO and content marketing are essential. We analyze your needs and design a strategy that prioritizes impact and ROI.",
  },
  {
    question: "How do you decide which channels are right for my brand?",
    answer:
      "We study your target audience, industry, and competitors to identify the platforms and strategies that deliver the best results. Every recommendation is data-driven, ensuring your marketing reaches the right people at the right time.",
  },
  {
    question: "Will I see real results, or is it just clicks and impressions?",
    answer:
      "We focus on measurable outcomes, not just vanity metrics. Every campaign is tracked for conversions, leads, sales, and ROI, so you can see exactly how your investment drives tangible business growth.",
  },
  {
    question: "Can you make my website perform better on Google search?",
    answer:
      "Yes. Our SEO experts optimize your site technically, improve content relevance, and build authority signals to increase visibility and rankings. This ensures your website attracts targeted visitors and converts them effectively.",
  },
  {
    question: "How do you track if a campaign is actually generating sales?",
    answer:
      "We use analytics and tracking tools to monitor conversions, leads, and customer actions. Detailed reports show exactly which channels and campaigns are delivering results, so you know your marketing is working.",
  },
  {
    question: "Do I need to create content, or will you handle it all?",
    answer:
      "We handle content creation end-to-end, including blog posts, social media, website copy, and ad creatives. We also collaborate with your team to ensure content reflects your brand voice and resonates with your audience.",
  },
  {
    question: "How quickly can my brand start seeing social media growth?",
    answer:
      "Organic growth takes time, typically 2–3 months, while paid campaigns can deliver measurable results within weeks. We combine both approaches to ensure consistent audience growth and engagement.",
  },
  {
    question: "Will my small business compete with bigger companies online?",
    answer:
      "Absolutely. With the right strategy, even small businesses can outrank larger competitors by targeting niche keywords, local markets, and precise audience segments. We focus on strategies that maximize impact regardless of size.",
  },
  {
    question: "What makes Stealth Digital different from other agencies?",
    answer:
      "We act as strategic partners, not just service providers. Our focus is on measurable growth, innovative strategies, and a results-driven approach. We combine expertise across SEO, marketing, web development, and branding to deliver sustainable business success.",
  },
];

export function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-28 bg-paper py-16 text-black md:py-24 lg:py-36"
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:order-2 lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-black px-3.5 py-1.5 text-xs font-semibold text-white">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            FAQ
          </p>
          <h2
            id="faq-title"
            className="mb-8 max-w-[19ch] font-display text-4xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl md:mb-12 lg:text-[clamp(3rem,4.5vw,4.5rem)]"
          >
            Got Questions? Let’s Clear Things Up.
          </h2>

          <div id="faq-questions" className="grid scroll-mt-32 gap-4 md:gap-5">
            {questions.map(({ question, answer }) => (
              <details
                key={question}
                name="home-faq"
                className={`${styles.item} group rounded-xl border border-black/15 bg-white/30 transition-colors open:border-black/70 open:bg-white/70`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-xl px-4 py-4 text-base font-semibold leading-snug focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black md:px-6 md:py-5 md:text-xl [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    aria-hidden
                    className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-prose px-4 pb-5 text-sm leading-relaxed text-black/75 md:px-6 md:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <aside className="self-start lg:sticky lg:top-[max(7rem,20vh)] lg:order-1 lg:col-span-5">
          <span aria-hidden className={styles.questionMark}>?</span>
          <p className="mb-7 max-w-[13ch] font-display text-3xl font-semibold leading-[1.08] tracking-tight md:text-4xl xl:text-5xl">
            Clear answers before you start a project.
          </p>
          <Button href="#faq-questions" showArrow>
            See FAQs
          </Button>
        </aside>
      </div>
    </section>
  );
}
