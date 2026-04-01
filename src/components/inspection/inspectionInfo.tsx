"use client";

import { inspectionCards, inspectionPlans } from "@/utils/constant";
import SmallHeader from "../general/smallHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import InspectionCard from "./pricingCard";
import GeneralCard from "../landingPage/generalCard";
import FooterPagesHeader from "../footerPages/footerpagesHeader";
import Image from "next/image";

function InspectionInfo() {
  const { ref: cardsRef, visible: cardsVisible } = useScrollReveal();
  const { ref: plansRef, visible: plansVisible } = useScrollReveal();

  return (
    <div className="bg-white py-10 lg:py-15 px-6">
      <div className="max-w-7xl mx-auto items-start">
        <div className="flex lg:flex-row flex-col">
          <FooterPagesHeader
            badge="Vehicle Inspections"
            title="Buy With "
            highlight="Confidence"
            description="Our certified inspectors provide comprehensive vehicle assessments so you can make informed decisions."
            alignLeft
          />
          <Image
            src="/assets/inspection.png"
            alt="Inspection"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>

        <div className="mt-12">
          <SmallHeader title="What We Inspect" color="#105F7A" />

          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10"
          >
            {inspectionCards.map((item, index) => (
              <GeneralCard
                key={index}
                index={index}
                visible={cardsVisible}
                icon={item.icon}
                title={item.title}
                description={item.subtitle}
                color={item.color}
              />
            ))}
          </div>
        </div>
        <div className="mt-12">
          <SmallHeader title="Inspection Packages" color="#105F7A" />

          <div
            ref={plansRef}
            className="grid mt-10 gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {inspectionPlans.map((plan, index) => (
              <InspectionCard
                key={plan.id}
                plan={plan}
                visible={plansVisible}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InspectionInfo;
