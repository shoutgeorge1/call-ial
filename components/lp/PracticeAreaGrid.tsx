import Link from "next/link";
import {
  CarIcon,
  MotorcycleIcon,
  BicycleIcon,
  TruckIcon,
  ScaleIcon,
} from "@/components/icons";
import { PhoneIcon } from "@/components/icons";

const PHONE = "844-467-4335";

const AREAS = [
  { icon: CarIcon, label: "Car Accidents", id: "car" },
  { icon: MotorcycleIcon, label: "Motorcycle Accidents", id: "motorcycle" },
  { icon: BicycleIcon, label: "Bicycle Accidents", id: "bicycle" },
  { icon: TruckIcon, label: "Truck Accidents", id: "truck" },
  { icon: ScaleIcon, label: "Wrongful Death", id: "wrongful-death" },
];

export default function PracticeAreaGrid() {
  return (
    <section className="bg-white section-padding" aria-labelledby="practice-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 id="practice-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl mb-2">
          Types of Accidents We Handle
        </h2>
        <p className="text-slate-600 mb-8 max-w-2xl">
          Our accident attorneys help injured people in Los Angeles County recover
          compensation for medical bills, lost wages, and pain and suffering.
        </p>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {AREAS.map(({ icon: Icon, label, id }) => (
            <div
              key={id}
              className="flex flex-col items-center rounded-lg border border-slate-200 bg-slate-50/50 p-6 text-center hover:border-red-200 hover:bg-red-50/30 transition-colors"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-200 text-red-800" aria-hidden>
                <Icon className="w-9 h-9" />
              </span>
              <p className="mt-3 font-semibold text-slate-900">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href={`tel:${PHONE}`}
            className="inline-flex min-h-tap min-w-tap items-center justify-center gap-2 rounded-lg bg-red-700 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-red-900/30 transition-all hover:bg-red-600 hover:shadow-xl hover:shadow-red-900/40 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            <PhoneIcon className="w-5 h-5" />
            Get Legal Help Now
          </Link>
        </div>
      </div>
    </section>
  );
}
