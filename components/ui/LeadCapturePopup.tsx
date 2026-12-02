"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
  MessageSquareText,
  X,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone"),
  brief: z.string().min(10, "Tell us a bit more about your project"),
});

type FormData = z.infer<typeof schema>;

const PROJECT_TYPES = [
  "Website",
  "SEO",
  "Social Media Marketing",
  "Performance Marketing (PPC)",
  "Mobile App",
  "Brand Identity",
  "Other",
];

const SUBMITTED_KEY = "stealth:leadPopupSubmitted";
const FORM_ID = "stealth-lead-capture-form";

export function LeadCapturePopup() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [projectTypes, setProjectTypes] = useState<string[]>([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (window.localStorage.getItem(SUBMITTED_KEY) === "true") return;
    const timer = window.setTimeout(() => setOpen(true), 3500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("stealth:open-lead-form", onOpen);
    return () => window.removeEventListener("stealth:open-lead-form", onOpen);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (nextOpen) setStatus("idle");
  };

  const toggleProjectType = (type: string) => {
    setProjectTypes((selected) =>
      selected.includes(type)
        ? selected.filter((item) => item !== type)
        : [...selected, type],
    );
  };

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    try {
      const body = new URLSearchParams({
        name: data.name,
        email: data.email,
        phone: data.phone,
        brief: data.brief,
        projectType: projectTypes.join(", "),
        _subject: "New Lead   Homepage Popup",
        source: "homepage-popup",
      });
      const response = await fetch(SITE.formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: body.toString(),
      });
      const json = await response.json().catch(() => null);
      const sent =
        response.ok &&
        json != null &&
        (json.success === "true" || json.success === true);

      if (!sent) {
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
      setProjectTypes([]);
      window.localStorage.setItem(SUBMITTED_KEY, "true");
      window.setTimeout(() => setOpen(false), 2200);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={() => handleOpenChange(true)}
            initial={{ opacity: 0, x: 20, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            exit={{ opacity: 0, x: 20, y: "-50%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="group/corner fixed right-0 top-1/2 z-[90] flex items-center gap-2.5 rounded-l-full bg-accent py-3.5 pl-4 pr-5 text-ink-950 shadow-lg shadow-accent/25 transition-all duration-300 hover:gap-3 hover:pl-5 hover:pr-6 hover:shadow-accent/40"
            aria-label="Open enquiry form"
          >
            <MessageSquareText
              size={18}
              strokeWidth={2}
              className="shrink-0 transition-transform group-hover/corner:scale-110"
            />
            <span className="whitespace-nowrap text-sm font-semibold tracking-tight">
              Quick Enquiry
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href="https://wa.me/918700181135"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-[90] inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-colors hover:bg-[#1ebe5d]"
      >
        <FaWhatsapp aria-hidden="true" className="size-7" />
      </a>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="flex h-[min(92dvh,760px)] max-h-[calc(100dvh-1.5rem)] max-w-[40rem] flex-col bg-[#101010] sm:rounded-[1.4rem]">
          <header className="relative shrink-0 border-b border-white/[0.08] bg-[#101010] px-5 pb-5 pt-6 sm:px-8 sm:pb-6 sm:pt-7">
            <div className="mb-2 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(255,212,0,0.8)]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent/90">
                Project enquiry
              </span>
            </div>
            <DialogTitle className="pr-12 font-display text-xl font-bold leading-tight tracking-tight text-cream sm:text-2xl">
              Let&apos;s scope your project.
            </DialogTitle>
            <DialogDescription className="mt-1.5 max-w-lg pr-8 text-sm leading-relaxed text-cream/55">
              Share a few details and we&apos;ll send you a custom growth plan within 48 hours.
            </DialogDescription>
            <DialogClose
              aria-label="Close enquiry form"
              className="absolute right-5 top-5 inline-flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-cream/55 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:right-7 sm:top-7"
            >
              <X className="size-4" />
            </DialogClose>
          </header>

          {status === "success" ? (
            <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 py-12 text-center sm:py-16">
              <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-accent/20 bg-accent/[0.08] text-accent shadow-[0_0_45px_rgba(255,212,0,0.08)]">
                <CheckCircle2 className="size-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-cream">Message received.</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/55">
                Thanks for reaching out. We&apos;ll be in touch with you shortly.
              </p>
            </div>
          ) : (
            <ScrollArea className="min-h-0 w-full flex-1">
              <form
                id={FORM_ID}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5 px-5 py-5 sm:space-y-6 sm:px-8 sm:py-6"
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <Field label="Name" error={errors.name?.message} htmlFor="name">
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="Your name"
                      autoComplete="name"
                      className="h-11 rounded-xl border-white/10 bg-white/[0.035] px-3.5 text-sm text-cream placeholder:text-cream/35 transition-colors focus-visible:border-accent/70 focus-visible:ring-accent/20"
                    />
                  </Field>
                  <Field label="Email" error={errors.email?.message} htmlFor="email">
                    <Input
                      id="email"
                      {...register("email")}
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                      className="h-11 rounded-xl border-white/10 bg-white/[0.035] px-3.5 text-sm text-cream placeholder:text-cream/35 transition-colors focus-visible:border-accent/70 focus-visible:ring-accent/20"
                    />
                  </Field>
                </div>

                <Field label="Phone / WhatsApp" error={errors.phone?.message} htmlFor="phone">
                  <Input
                    id="phone"
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 8700181135"
                    autoComplete="tel"
                    className="h-11 rounded-xl border-white/10 bg-white/[0.035] px-3.5 text-sm text-cream placeholder:text-cream/35 transition-colors focus-visible:border-accent/70 focus-visible:ring-accent/20"
                  />
                </Field>

                <Field label="Project brief" error={errors.brief?.message} htmlFor="brief">
                  <Textarea
                    id="brief"
                    {...register("brief")}
                    rows={3}
                    placeholder="Tell us about your goals, timelines, and what you re trying to achieve..."
                    className="min-h-24 resize-y rounded-xl border-white/10 bg-white/[0.035] px-3.5 py-3 text-sm leading-relaxed text-cream placeholder:text-cream/35 transition-colors focus-visible:border-accent/70 focus-visible:ring-accent/20"
                  />
                </Field>

                <fieldset className="space-y-3">
                  <legend className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream/55">
                    What are you looking for?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((option) => {
                      const selected = projectTypes.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleProjectType(option)}
                          className={cn(
                            "inline-flex min-h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010]",
                            selected
                              ? "border-accent/70 bg-accent text-ink-950 shadow-[0_4px_20px_rgba(255,212,0,0.16)]"
                              : "border-white/10 bg-white/[0.025] text-cream/65 hover:border-white/25 hover:bg-white/[0.06] hover:text-cream",
                          )}
                        >
                          <span
                            className={cn(
                              "flex size-4 items-center justify-center rounded-full border",
                              selected
                                ? "border-ink-950/20 bg-ink-950/10"
                                : "border-white/15 text-cream/50",
                            )}
                          >
                            {selected ? (
                              <Check className="size-2.5" strokeWidth={3} />
                            ) : (
                              <span className="text-[10px] leading-none">+</span>
                            )}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {status === "error" && (
                  <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-xs leading-relaxed text-red-300">
                    Something went wrong. Please try again or email{" "}
                    <a href={`mailto:${SITE.email}`} className="underline underline-offset-2">
                      {SITE.email}
                    </a>.
                  </p>
                )}
              </form>
            </ScrollArea>
          )}

          {status !== "success" && (
            <footer className="flex shrink-0 flex-col gap-4 border-t border-white/[0.08] bg-[#101010] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5">
              <p className="max-w-xs text-[11px] leading-relaxed text-cream/40">
                By sending this form, you agree to hear from our team. No spam, ever.
              </p>
              <button
                type="submit"
                form={FORM_ID}
                disabled={status === "sending"}
                className="group inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-ink-950 shadow-[0_5px_24px_rgba(255,212,0,0.16)] transition hover:-translate-y-0.5 hover:bg-accent-400 hover:shadow-[0_8px_32px_rgba(255,212,0,0.24)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] disabled:cursor-wait disabled:opacity-65 sm:w-auto"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send enquiry
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </footer>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2">
      <Label
        htmlFor={htmlFor}
        className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cream/55"
      >
        {label}
      </Label>
      {children}
      {error && <p className="text-xs leading-snug text-red-400">{error}</p>}
    </div>
  );
}
