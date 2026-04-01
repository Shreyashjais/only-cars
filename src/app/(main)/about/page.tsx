import AboutClient from "@/components/about/aboutClient";
import FooterPagesHeader from "@/components/footerPages/footerpagesHeader";
import StatsCard from "@/components/landingPage/statsCard";
import { aboutStatsData } from "@/utils/constant";
import Image from "next/image";
import { BiSolidMedal } from "react-icons/bi";

export default function Page() {
  return (
    <div className="bg-white py-10 lg:py-15">
      <div className="max-w-6xl mx-auto items-start px-4">
        <div className="flex lg:flex-row flex-col gap-2">
          <FooterPagesHeader
            badge="Our Story"
            title="Redefining the Way India "
            highlight="Buys Cars"
            description="Founded in 2025, OnlyCars has grown from a small Noida startup to India's most trusted
             premium automotive marketplace, connecting millions of buyers with their dream vehicles"
            alignLeft
          />

          <Image
            src="/assets/about.jpg"
            alt="About Us"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>
      </div>

      <StatsCard data={aboutStatsData} />

      <div className="flex mx-auto py-10 rounded-xl items-center max-w-3xl justify-center px-4 flex-col gap-2 mt-10 bg-white">
        <span className="text-[#0f6f7c] text-sm rounded-full">
          <BiSolidMedal size={48} />
        </span>

        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-6 leading-tight">
          Our Mission
        </h1>

        <p className="text-gray-500 mt-3 max-w-2xl text-center">
          To create the most transparent, efficient, and enjoyable car buying
          experience in India. We believe everyone deserves access to premium
          vehicles at fair prices, backed by trust and technology.
        </p>
      </div>
      <AboutClient />
    </div>
  );
}
