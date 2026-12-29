import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { EXPERIENCE, PROFILE, STATS } from "@/data/portfolio";
import { ResumePrintButton } from "@/components/ResumePrintButton";

export const metadata: Metadata = {
  title: `Resume — ${PROFILE.fullName}`,
  description: `Resume and work history for ${PROFILE.fullName}, ${PROFILE.roleLine}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#F4F4F0] px-4 py-8 text-[#141413] sm:px-8 sm:py-12 print:bg-white print:p-0">
      {/* Top action bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A4844] hover:text-[#141413]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to portfolio</span>
        </Link>

        <div className="flex items-center gap-2">
          <ResumePrintButton />
          <a
            href={PROFILE.resumePdfUrl}
            download
            className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F4F4F0] transition-transform hover:scale-[1.02]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Printable minimal editorial resume sheet */}
      <article className="mx-auto max-w-3xl rounded-2xl border border-[#141413]/10 bg-white p-8 shadow-sm sm:p-12 print:rounded-none print:border-0 print:p-6 print:shadow-none">
        <header className="flex flex-col justify-between gap-4 border-b border-[#141413]/12 pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 text-base font-medium text-[#4A4844]">
              {PROFILE.roleLine}
            </p>
          </div>

          <div className="space-y-0.5 text-sm text-[#4A4844] sm:text-right">
            <p>{PROFILE.email}</p>
            <p>{PROFILE.phone}</p>
            <p>{PROFILE.location}</p>
          </div>
        </header>

        <section className="py-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#706D67]">
            Summary
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#2D2B28]">
            {PROFILE.bioPrimary} {PROFILE.bioSecondary}
          </p>
        </section>

        <section className="grid grid-cols-2 gap-4 border-y border-[#141413]/10 py-5 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <p className="font-display text-xl font-extrabold text-[#141413]">
                {s.value}
                {s.suffix}
              </p>
              <p className="text-xs text-[#5C5954]">{s.label}</p>
            </div>
          ))}
        </section>

        <section className="py-6">
          <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#706D67]">
            Experience
          </h2>
          <div className="mt-4 space-y-5">
            {EXPERIENCE.map((item) => (
              <div key={item.company}>
                <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline">
                  <h3 className="text-base font-bold text-[#141413]">
                    {item.company} ·{" "}
                    <span className="font-medium text-[#4A4844]">{item.role}</span>
                  </h3>
                  <span className="text-xs text-[#706D67]">{item.period}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#4A4844]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 border-t border-[#141413]/12 pt-6 sm:grid-cols-2">
          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#706D67]">
              Services &amp; Skills
            </h2>
            <ul className="mt-2.5 space-y-1 text-sm text-[#2D2B28]">
              {PROFILE.services.map((service) => (
                <li key={service}>• {service}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#706D67]">
              Software &amp; Education
            </h2>
            <p className="mt-2.5 text-sm text-[#2D2B28]">
              Premiere Pro, After Effects, DaVinci Resolve, Photoshop, Blender, Audition
            </p>
            <p className="mt-4 text-sm font-semibold text-[#141413]">
              {PROFILE.education}
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
