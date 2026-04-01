"use client";

import GeneralCard from "@/components/landingPage/generalCard";
import SmallHeader from "@/components/general/smallHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { leadershipCards, ourValuesCards } from "@/utils/constant";

export default function AboutClient() {
  const { ref: valuesRef, visible: valuesVisible } = useScrollReveal();
  const { ref: teamRef, visible: teamVisible } = useScrollReveal();

  return (
    <>
      <div className="mt-12 max-w-7xl mx-auto px-4">
        <SmallHeader title="Our Values" color="#105F7A" />

        <div
          ref={valuesRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10"
        >
          {ourValuesCards.map((item, index) => (
            <GeneralCard
              key={index}
              index={index}
              visible={valuesVisible}
              icon={item.icon}
              title={item.title}
              description={item.subtitle}
              color={item.color}
            />
          ))}
        </div>
      </div>
      <div className="mt-12 max-w-7xl mx-auto px-4">
        <SmallHeader title="Leadership Team" color="#105F7A" />

        <div
          ref={teamRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10"
        >
          {leadershipCards.map((item, index) => (
            <GeneralCard
              key={index}
              index={index}
              visible={teamVisible}
              icon={item.icon}
              title={item.title}
              description={item.subtitle}
              color={item.color}
              center
            />
          ))}
        </div>
      </div>
    </>
  );
}
