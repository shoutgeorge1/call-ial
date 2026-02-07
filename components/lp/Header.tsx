import Link from "next/link";
import Image from "next/image";
import { PhoneIcon } from "@/components/icons";

const PHONE = "844-467-4335";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Image
            src="/assets/logo-placeholder.svg"
            alt="Insider Accident Lawyers"
            width={160}
            height={40}
            className="h-8 w-auto"
            priority
          />
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`tel:${PHONE}`}
            className="inline-flex min-h-tap min-w-tap items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
          >
            <PhoneIcon className="w-4 h-4" />
            Call {PHONE}
          </Link>
          <a
            href="#case-evaluation"
            className="hidden sm:inline-flex min-h-tap items-center rounded-lg border-2 border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Free Case Review
          </a>
        </div>
      </div>
    </header>
  );
}
