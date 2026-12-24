import { BookingBanner } from "@/components/BookingBanner";
import { ClosingFooter } from "@/components/ClosingFooter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FeaturedProperties } from "@/components/FeaturedProperties";
import { HomeHero } from "@/components/HomeHero";
import { ClosingInquiryBar } from "@/components/ClosingInquiryBar";
import { Preloader } from "@/components/Preloader";
import { ServicesScrollShowcase } from "@/components/ServicesScrollShowcase";
import { SuitesShowcase } from "@/components/SuitesShowcase";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#111113] text-[#FAF9F6]">
      <Preloader />
      <HomeHero />

      <div className="relative z-10 bg-[#111113] text-[#FAF9F6]">
        <FeaturedProperties />
      </div>

      <div className="relative z-10 bg-[#FAF9F6] text-[#141416]">
        <SuitesShowcase />
      </div>

      <div className="relative z-10 bg-[#111113] text-[#FAF9F6]">
        <BookingBanner />
      </div>

      <div className="relative z-10 bg-[#FAF9F6] text-[#141416]">
        <ServicesScrollShowcase />
      </div>

      <div className="relative z-10 bg-[#111113] text-[#FAF9F6]">
        <FaqAccordion />
        <ClosingInquiryBar />
        <ClosingFooter />
      </div>
    </main>
  );
}