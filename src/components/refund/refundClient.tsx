"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { refundPolicy } from "@/utils/constant";
import GeneralCard from "@/components/landingPage/generalCard";

export default function RefundPolicyClient() {
  const { ref, visible } = useScrollReveal();

  return (
    <div ref={ref} className="my-6 lg:my-12 space-y-10 flex items-center flex-col">
      {refundPolicy.map((item, index) => (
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
  );
}