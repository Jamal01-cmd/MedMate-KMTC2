import { Activity, BookOpen, Bot, Calculator, ClipboardCheck, GraduationCap, LayoutDashboard, ShieldCheck } from "lucide-react";

export const programmes = ["Clinical Medicine", "Nursing", "Pharmacy", "Laboratory Sciences"];

export const features = [
  {
    icon: Bot,
    title: "AI medical tutor",
    description: "KMTC-aware explanations for clinical reasoning, nursing care plans, pharmacy, and lab interpretation."
  },
  {
    icon: ClipboardCheck,
    title: "Past paper analyzer",
    description: "Upload or paste questions and get marking-scheme style explanations with exam technique."
  },
  {
    icon: Calculator,
    title: "Drug dosage calculator",
    description: "Weight-based, frequency, and infusion calculations with unit checks and safety reminders."
  },
  {
    icon: BookOpen,
    title: "Notes library",
    description: "Structured medical notes by course, topic, and revision priority."
  },
  {
    icon: Activity,
    title: "Performance analytics",
    description: "Track weak topics, quiz trends, study streaks, and OSCE readiness."
  },
  {
    icon: ShieldCheck,
    title: "Admin controls",
    description: "Manage learners, notes, analytics, and content quality from one secure dashboard."
  }
];

export const noteCategories = [
  {
    title: "Management of malaria",
    category: "Clinical Medicine",
    summary: "Diagnosis, danger signs, treatment principles, and prevention in the Kenyan context.",
    tags: ["medicine", "infectious disease", "exam"]
  },
  {
    title: "Postpartum hemorrhage",
    category: "Nursing",
    summary: "Rapid recognition, uterotonic use, escalation, and OSCE communication points.",
    tags: ["midwifery", "emergency", "osce"]
  },
  {
    title: "Antibiotic stewardship",
    category: "Pharmacy",
    summary: "Rational prescribing, resistance prevention, counselling, and monitoring.",
    tags: ["pharmacology", "public health"]
  },
  {
    title: "Full hemogram interpretation",
    category: "Laboratory Sciences",
    summary: "RBC, WBC, platelet indices and common clinical interpretation patterns.",
    tags: ["hematology", "lab"]
  }
];

export const dashboardMetrics = [
  { label: "Study streak", value: "12 days", trend: "+4 this month" },
  { label: "Tutor sessions", value: "48", trend: "82% helpful" },
  { label: "Past papers", value: "19", trend: "7 improved topics" },
  { label: "OSCE readiness", value: "74%", trend: "+11%" }
];

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/chatbot", label: "AI Tutor", icon: Bot },
  { href: "/past-papers", label: "Past Papers", icon: ClipboardCheck },
  { href: "/drug-calculator", label: "Dosage", icon: Calculator },
  { href: "/notes", label: "Notes", icon: BookOpen },
  { href: "/admin", label: "Admin", icon: GraduationCap }
];
