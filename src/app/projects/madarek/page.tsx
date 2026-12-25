import Link from "next/link";
import {
  ArrowLeft,
  Users,
  CalendarCheck,
  GraduationCap,
  MessageSquareText,
  Monitor,
  Languages,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import { MadarekGallery } from "@/components/MadarekGallery";
import type { Metadata } from "next";

const MADAREK_URL = "https://madarek-edu.vercel.app";

export const metadata: Metadata = {
  title: "إدارة أعمال المعلّم — Madarek Product",
  description:
    "إدارة أعمال المعلّم is Madarek's teacher-operations desktop product for student records, teaching groups, attendance, exams, and parent follow-up.",
  alternates: { canonical: "/projects/madarek" },
  openGraph: {
    title: "إدارة أعمال المعلّم — A Madarek Product",
    description:
      "An Arabic-first desktop product within Madarek, an education-focused digital services business for teachers.",
    url: "/projects/madarek",
  },
};

const features = [
  {
    icon: Users,
    title: "Student Records",
    arabic: "إدارة بيانات الطلاب",
    description:
      "Keep student details, contact information, and group assignments organized in one place.",
    color: "text-emerald-400",
  },
  {
    icon: CalendarCheck,
    title: "Class Attendance",
    arabic: "تسجيل حضور الحصص",
    description:
      "Record attendance for each class and distinguish between present, absent, and excused students.",
    color: "text-cyan-400",
  },
  {
    icon: GraduationCap,
    title: "Exams & Results",
    arabic: "الامتحانات والنتائج",
    description:
      "Set up exams, record student scores, and keep results connected to the relevant students and groups.",
    color: "text-amber-400",
  },
  {
    icon: MessageSquareText,
    title: "Parent Follow-up",
    arabic: "متابعة أولياء الأمور",
    description:
      "Prepare attendance and exam-result notifications, then review the recipient list and message previews.",
    color: "text-violet-400",
  },
];

export default function MadarekProductPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      <section className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-violet-950/50 text-violet-300 border border-violet-800/60">
            Software Product
          </span>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
            Desktop Application
          </span>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-emerald-950/40 text-emerald-300 border border-emerald-800/40">
            Arabic RTL
          </span>
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
            A product by Madarek
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-100">
            إدارة أعمال المعلّم
          </h1>
          <h2 className="text-lg sm:text-xl font-semibold text-zinc-300">
            Teacher Operations Management
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl leading-relaxed">
            The student-management application is the teacher-operations product
            within Madarek (مدارِك), an education-focused digital services business
            for teachers. It brings student records, teaching groups, class
            attendance, exam results, and parent follow-up into one Arabic-first
            desktop workspace.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
            <span>Part of the Madarek product offering</span>
            <span aria-hidden="true">·</span>
            <a
              href={MADAREK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-violet-300 hover:text-violet-200"
            >
              Madarek website
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="https://madarek-edu.vercel.app/teacher-operations#request"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors"
          >
            Product inquiry
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href={MADAREK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800 transition-colors"
          >
            Visit Madarek
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-1">
              App Preview
            </p>
            <h2 className="text-2xl font-bold text-zinc-100">Inside the product</h2>
          </div>
          <span className="hidden sm:block text-xs font-mono text-zinc-500">
            Application interface
          </span>
        </div>
        <MadarekGallery />
      </section>

      <section className="space-y-5">
        <div className="max-w-3xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Made for teaching workflows
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-100">
            The essentials of student management, together.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            إدارة أعمال المعلّم is designed around the recurring operational work
            of individual teachers, from organizing student information to
            following up on attendance and results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center ${feature.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-arabic text-xs text-zinc-500" dir="rtl">
                    {feature.arabic}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-zinc-100">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3">
          <div className="flex items-center gap-2 text-zinc-300">
            <Monitor className="w-4 h-4 text-emerald-400" />
            <h3 className="font-semibold text-sm">Product details</h3>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-zinc-500">Platform</dt>
              <dd className="text-zinc-200">Desktop application</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-zinc-500">Intended users</dt>
              <dd className="text-zinc-200">Individual teachers</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-zinc-500">Interface</dt>
              <dd className="text-zinc-200">Arabic · RTL</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-zinc-500">Product family</dt>
              <dd className="text-zinc-200">
                <a
                  href={MADAREK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-violet-300 hover:text-violet-200"
                >
                  Madarek
                </a>
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-zinc-500">Status</dt>
              <dd className="text-emerald-300">In active development</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 space-y-3">
          <div className="flex items-center gap-2 text-zinc-300">
            <Code2 className="w-4 h-4 text-emerald-400" />
            <h3 className="font-semibold text-sm">Product development</h3>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Designed and developed with React, TypeScript, and Tauri. إدارة أعمال
            المعلّم is one product within Madarek&apos;s broader education-focused
            offering for teachers.
          </p>
          <div className="flex items-center gap-2 text-xs text-zinc-500">
            <Languages className="w-3.5 h-3.5" />
            Arabic-first interface
          </div>
          <a
            href={MADAREK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 hover:text-violet-200"
          >
            Explore Madarek
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </section>

      <section className="pt-6 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-4 text-sm">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Explore other projects
        </Link>
        <Link
          href="https://madarek-edu.vercel.app/teacher-operations#request"
          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Visit Madarek
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </section>
    </main>
  );
}
