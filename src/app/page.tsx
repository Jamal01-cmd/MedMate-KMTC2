import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpenCheck, CheckCircle2, Github, GraduationCap, Instagram, Linkedin, MessageSquareText, ShieldCheck, Sparkles, Stethoscope, TrendingUp } from "lucide-react";
import { MarketingNav } from "@/components/marketing-nav";
import { Card } from "@/components/ui/card";
import { features, programmes } from "@/lib/data";

const assistantMessages = [
  {
    role: "Student",
    text: "Explain severe malaria management in KMTC exam style."
  },
  {
    role: "MedMate AI",
    text: "Start with ABCDE, confirm danger signs, test with mRDT or microscopy, give IV artesunate, monitor glucose, fluids, urine output, and complications."
  },
  {
    role: "OSCE Tip",
    text: "Say what you will monitor, when you will refer, and how you counsel the patient or caregiver."
  }
];

const studentOutcomes = [
  { icon: BookOpenCheck, label: "Past paper confidence", value: "2.8x" },
  { icon: Stethoscope, label: "OSCE-ready prompts", value: "120+" },
  { icon: TrendingUp, label: "Tracked weak topics", value: "24/7" }
];

const testimonials = [
  {
    quote: "The explanations feel like a lecturer breaking down the marking scheme, not a generic chatbot.",
    name: "Clinical medicine student",
    detail: "KMTC Nairobi"
  },
  {
    quote: "I use the OSCE prompts before skills lab. It helps me organise answers and remember danger signs.",
    name: "Nursing student",
    detail: "Year 2"
  },
  {
    quote: "The dosage calculator and pharmacy notes make revision much faster before practicals.",
    name: "Pharmacy student",
    detail: "Diploma programme"
  }
];

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <main className="overflow-hidden">
        <section className="relative min-h-screen">
          <Image
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=2200&q=85"
            alt="Medical student using digital learning tools"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/38 dark:from-slate-950 dark:via-slate-950/88 dark:to-slate-950/48" />
          <div className="absolute inset-0 medical-grid opacity-70" />
          <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-20 pt-28 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border bg-white/82 px-3 py-1 text-sm font-semibold text-primary shadow-sm backdrop-blur dark:bg-slate-950/70">
                <Sparkles className="h-4 w-4" />
                AI study support for Kenya&apos;s next clinicians
              </div>
              <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
                Master KMTC exams with a medical AI tutor built for students.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
                MedMate KMTC helps clinical medicine, nursing, pharmacy, and laboratory sciences students revise faster, practise OSCEs, understand past papers, and calculate drug dosages with confidence.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/dashboard" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-primary-foreground shadow-glow transition hover:-translate-y-0.5">
                  Start learning <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/chatbot" className="inline-flex h-12 items-center justify-center gap-2 rounded-md border bg-white/82 px-6 text-sm font-bold text-slate-950 backdrop-blur transition hover:-translate-y-0.5 dark:bg-slate-950/74 dark:text-white">
                  Try AI tutor <MessageSquareText className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {programmes.map((programme) => (
                  <span key={programme} className="rounded-full border bg-white/76 px-3 py-1 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur dark:bg-slate-950/68 dark:text-slate-200">
                    {programme}
                  </span>
                ))}
              </div>
            </div>
            <div id="assistant" className="glass rounded-lg p-3 shadow-glow sm:p-5">
              <div className="rounded-lg bg-slate-950 p-4 text-slate-100 sm:p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-sm text-sky-300">MedMate AI Assistant</p>
                    <p className="text-xl font-bold">Exam-mode clinical reasoning</p>
                  </div>
                  <div className="rounded-md bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">Live</div>
                </div>
                <div className="mt-5 space-y-4">
                  {assistantMessages.map((message) => (
                    <div key={message.role} className="rounded-lg border border-white/10 bg-white/[0.06] p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">{message.role}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-200">{message.text}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {studentOutcomes.map((item) => (
                    <div key={item.label} className="rounded-lg bg-white/[0.06] p-3">
                      <item.icon className="h-4 w-4 text-emerald-300" />
                      <p className="mt-2 text-lg font-black">{item.value}</p>
                      <p className="text-xs leading-5 text-slate-400">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Built for KMTC revision</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Everything a medical student needs between lecture hall, ward round, and exam room.</h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="group transition hover:-translate-y-1 hover:shadow-glow">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 px-4 py-20 text-white sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-sky-400/15 text-sky-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">Student-first messaging, not generic medical content.</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Answers are structured around how KMTC students revise: short definitions, clinical priorities, marking points, OSCE phrases, counselling notes, and safety checks.
              </p>
              <Link href="/past-papers" className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-bold text-slate-950">
                Analyze a past paper <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "KMTC-focused explanations",
                "Viva and OSCE preparation",
                "Drug calculation safety steps",
                "Kenyan guideline-oriented framing"
              ].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/[0.06] p-5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  <p className="mt-4 font-bold">{item}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Clear enough for revision, structured enough for exam answers, cautious enough for clinical learning.</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="bg-background px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Student voices</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Designed for how Kenyan medical students actually study.</h2>
              </div>
              <div className="flex items-center gap-2 rounded-lg border bg-white/78 p-3 text-sm font-semibold text-muted-foreground dark:bg-slate-950/70">
                <ShieldCheck className="h-5 w-5 text-emerald-500" />
                Educational support with safety guardrails
              </div>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <p className="text-lg leading-8">&quot;{testimonial.quote}&quot;</p>
                  <div className="mt-6 border-t pt-4">
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.detail}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-lg bg-primary p-8 text-primary-foreground shadow-glow sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Ready to revise with a smarter medical study partner?</h2>
                <p className="mt-4 max-w-2xl text-base leading-8 text-white/82">
                  Start with the AI tutor, open your dashboard, or paste a past paper question and get a structured answer in seconds.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link href="/chatbot" className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-bold text-primary">
                  Ask MedMate <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/login" className="inline-flex h-12 items-center justify-center rounded-md border border-white/35 px-6 text-sm font-bold text-white">
                  Create account
                </Link>
              </div>
            </div>
          </div>
        </section>

        <footer className="border-t bg-white/78 px-4 py-8 backdrop-blur dark:bg-slate-950/72 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>
              Developed by <span className="font-bold text-foreground">Kevin Jamal</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {[
                { label: "Instagram", href: "https://instagram.com/Kevin_Jamal01", icon: Instagram },
                { label: "X", href: "https://x.com/Kevin_Jamal01", icon: MessageSquareText },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/Kevin_Jamal01", icon: Linkedin },
                { label: "GitHub", href: "https://github.com/Kevin_Jamal01", icon: Github }
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-2 font-semibold transition hover:border-primary hover:text-primary"
                  target="_blank"
                  rel="noreferrer"
                >
                  <social.icon className="h-4 w-4" />
                  @{social.href.split("/").pop()}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
