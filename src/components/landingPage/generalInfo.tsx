"use client";

import SectionHeader from "../general/sectionHeader";
import SmallHeader from "../general/smallHeader";
import InfoCard from "../howItWorks/infoCard";
import { forBuyers, forSellers } from "@/utils/constant";

function GeneralInfo() {
  return (
    <section className="w-full max-w-8xl mx-auto px-4 sm:px-6 lg:px-8  md:mt-2 py-8 lg:py-14">
      <SectionHeader
        title="How It Works"
        subtitle="Simple, transparent, and hassle-free process for buyers and sellers"
      />

    
      <div className="mt-12">
        <SmallHeader title="For Buyers" color="#105F7A" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10">
          {forBuyers.map((item, index) => (
            <InfoCard
              key={index}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              color={item.color}
            />
          ))}
        </div>
      </div>

      <div className="mt-16">
        <SmallHeader title="For Sellers" color="#FF6333" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10">
          {forSellers.map((item, index) => (
            <InfoCard
              key={index}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default GeneralInfo;
