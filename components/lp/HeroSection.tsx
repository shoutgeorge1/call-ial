"use client";

import Link from "next/link";
import { CheckIcon, PhoneIcon } from "@/components/icons";

const PHONE = "844-467-4335";
const bullets = [
  "12+ Years of Experience",
  "No Fee Unless We Win",
  "Free Consultation — No Obligation",
];

export default function HeroSection() {
  return (
    <section
      className="bg-slate-900 text-white section-padding"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2 md:gap-12 md:items-center">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight leading-[1.15] sm:text-4xl sm:leading-[1.2] md:text-5xl md:leading-[1.15]"
            >
              Los Angeles Car Accident Lawyer — Free Consultation
            </h1>
            <p className="mt-6 text-lg text-slate-300 sm:text-xl sm:mt-7">
              Speak with a Los Angeles car accident attorney and injury lawyer for
              a free consultation after your crash.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-9">
              <Link
                href={`tel:${PHONE}`}
                className="inline-flex min-h-tap min-w-tap items-center justify-center gap-2 rounded-lg bg-red-700 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-red-900/30 transition-all hover:bg-red-600 hover:shadow-xl hover:shadow-red-900/40 active:scale-[0.98] active:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                <PhoneIcon className="w-5 h-5" />
                Talk to a Lawyer Now
              </Link>
              <a
                href="#case-evaluation"
                className="inline-flex min-h-tap min-w-tap items-center justify-center rounded-lg border-2 border-white px-6 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-slate-900 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                Check My Case
              </a>
            </div>
            <p className="mt-5 text-sm text-slate-400">
              Serving: Los Angeles County and nearby areas
            </p>
            <ul className="mt-6 space-y-3" role="list">
              {bullets.map((text) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="flex-shrink-0 text-red-500" aria-hidden>
                    <CheckIcon className="w-6 h-6" />
                  </span>
                  <span className="text-slate-200">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="relative w-full max-w-sm aspect-[4/3] rounded-lg bg-slate-800 flex items-center justify-center overflow-hidden before:absolute before:inset-0 before:content-[''] before:bg-gradient-to-t before:from-slate-900/60 before:via-transparent before:to-transparent before:pointer-events-none">
              <div className="relative z-0 text-slate-600 text-sm text-center px-4">
                Attorney / hero placeholder
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2">
                <span className="text-yellow-400 font-semibold">★★★★★</span>
                <span className="text-sm text-slate-300">Top Rated</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2">
                <span className="text-yellow-400 font-semibold">★★★★★</span>
                <span className="text-sm text-slate-300">Yelp</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
