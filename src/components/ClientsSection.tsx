"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLIENTS, TESTIMONIALS, type ClientBrand } from "@/data/portfolio";
import { EDITORIAL_EASE, KineticDivider } from "./MotionPrimitives";

function BrandLogo({ client }: { client: ClientBrand }) {
  const initials = client.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  if (client.logoStyle === "serif") {
    return (
      <span className="inline-flex items-center gap-2.5">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-sm text-[11px] font-bold text-white"
          style={{ backgroundColor: client.accentColor }}
        >
          {initials}
        </span>
        <span className="font-serif text-base font-bold text-[#141413]">
          {client.name}
        </span>
      </span>
    );
  }
  if (client.logoStyle === "italic") {
    return (
      <span className="inline-flex items-center gap-2.5">
        <span
          className="h-2.5 w-5 -skew-x-12"
          style={{ backgroundColor: client.accentColor }}
        />
        <span className="font-display text-base font-extrabold italic text-[#141413]">
          {client.name}
        </span>
      </span>
    );
  }
  if (client.logoStyle === "mono") {
    return (
      <span className="inline-flex items-center gap-2.5">
        <span
          className="h-5 w-5 rounded-full border-[4px]"
          style={{ borderColor: client.accentColor }}
        />
        <span className="font-display text-base font-bold text-[#141413]">
          {client.name}
        </span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white"
        style={{ backgroundColor: client.accentColor }}
      >
        {initials}
      </span>
      <span className="font-display text-base font-bold text-[#141413]">
        {client.name}
      </span>
    </span>
  );
}

export function ClientsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="mx-auto w-full max-w-[1360px] pb-24">
      <KineticDivider
        id="clients"
        eyebrow="Clients"
        label="Brands & creators I've worked with"
      />

      {/* Sleek horizontal logo strip */}
      <div className="mb-12 overflow-hidden border-y border-[#141413]/10 py-5">
        <div className="marquee-track items-center gap-14 px-6" data-paused="false">
          {[...CLIENTS, ...CLIENTS].map((client, idx) => (
            <div key={`${client.id}-${idx}`} className="shrink-0 opacity-80">
              <BrandLogo client={client} />
            </div>
          ))}
        </div>
      </div>

      {/* Minimal hairline index table (breaks up card repetition) */}
      <div className="px-6 sm:px-10">
        <div className="hidden grid-cols-12 gap-4 border-b border-[#141413]/15 pb-3 text-xs font-semibold text-[#706D67] md:grid">
          <span className="col-span-3">Client</span>
          <span className="col-span-3">Work</span>
          <span className="col-span-3">Outcome</span>
          <span className="col-span-3 text-right">Profile</span>
        </div>

        <div className="divide-y divide-[#141413]/10">
          {CLIENTS.map((client, idx) => (
            <motion.a
              key={client.id}
              href={client.profileUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="Profile"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.04, duration: 0.4, ease: EDITORIAL_EASE }}
              className="group grid grid-cols-1 items-center gap-2 py-5 transition-colors hover:bg-black/[0.025] md:grid-cols-12 md:gap-4 md:px-2"
            >
              <div className="flex items-center justify-between md:col-span-3">
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  <BrandLogo client={client} />
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#9A9690] md:hidden" />
              </div>
              <p className="text-sm text-[#4A4844] md:col-span-3">
                {client.deliverables}
              </p>
              <p className="text-sm font-medium text-[#141413] md:col-span-3">
                {client.result}
              </p>
              <div className="hidden items-center justify-end gap-1.5 text-sm text-[#5C5954] group-hover:text-[#141413] md:col-span-3 md:flex">
                <span>{client.handle}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Clean airy pull-quotes */}
        <div className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.07, duration: 0.45, ease: EDITORIAL_EASE }}
              className="border-t border-[#141413]/20 pt-6"
            >
              <blockquote className="text-[17px] leading-[1.6] text-[#141413]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-[#5C5954]">
                <strong className="font-semibold text-[#141413]">{item.author}</strong>,{" "}
                {item.role} at {item.company}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
