"use client";

import Link from "next/link";
import { PhoneIcon } from "@/components/icons";

const PHONE = "844-467-4335";

export default function ConversionCtaStrip() {
  return (
    <section
      className="bg-red-700 text-white section-padding sticky bottom-0 z-10 md:static"
      aria-label="Call to action"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
        <p className="text-lg font-semibold text-center sm:text-left">
          Don&apos;t accept anything until you know your case value. Talk to a lawyer now.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`tel:${PHONE}`}
            className="inline-flex min-h-tap min-w-tap items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-lg font-bold text-red-700 shadow-md transition-all hover:bg-slate-100 hover:shadow-lg active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-700"
          >
            <PhoneIcon className="w-5 h-5" />
            Talk to a Lawyer Now
          </Link>
          <a
            href="#case-evaluation"
            className="inline-flex min-h-tap min-w-tap items-center justify-center rounded-lg border-2 border-white px-6 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-red-700 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-red-700"
          >
            Check My Case
          </a>
        </div>
        <p className="text-sm text-red-200">
          <Link href={`tel:${PHONE}`} className="font-semibold underline">
            {PHONE}
          </Link>
          {" "}| Available 24/7
        </p>
      </div>
    </section>
  );
}
