"use client";

import SectionHeader from "../general/sectionHeader";
import { dealerWorking } from "@/utils/constant";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import GeneralCard from "../landingPage/generalCard";

function DealerWorking() {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8  mb-6 "
    >
      <SectionHeader
        title="How It Works"
        subtitle="Three simple steps to start selling more cars"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-7 mt-10">
        {dealerWorking.map((item, index) => (
          <GeneralCard
            key={index}
            index={index}
            visible={visible}
            icon={item.icon}
            title={item.title}
            description={item.subtitle}
            color={item.color}
          />
        ))}
      </div>
    </div>
  );
}

export default DealerWorking;
