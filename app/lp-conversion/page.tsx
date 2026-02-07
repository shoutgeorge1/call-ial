import {
  Header,
  HeroSection,
  TrustBadgeRow,
  SettlementSection,
  PracticeAreaGrid,
  AuthorityTestimonialBand,
  ConversionCtaStrip,
  CaseEvaluationSection,
} from "@/components/lp";

export const metadata = {
  title: "Los Angeles Car Accident Lawyer | Free Consultation | Insider Accident Lawyers",
  description:
    "Speak with a Los Angeles car accident attorney for a free consultation. No fee unless we win. 12+ years experience. Call 844-467-4335.",
};

export default function LpConversionPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <HeroSection />
      <TrustBadgeRow />
      <SettlementSection />
      <PracticeAreaGrid />
      <AuthorityTestimonialBand />
      <CaseEvaluationSection />
      <ConversionCtaStrip />
    </main>
  );
}
