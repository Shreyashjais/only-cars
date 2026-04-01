"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { returnPolicyData } from "@/utils/constant";
import GeneralCard from "@/components/landingPage/generalCard";
import { FaCarSide, FaDollarSign } from "react-icons/fa6";
import { FiBookOpen, FiSearch } from "react-icons/fi";

const iconMap = {
  finance: FaDollarSign,
  sell: FaCarSide,
  search: FiSearch,
  research: FiBookOpen,
};

export default function ReturnPolicyClient() {
  const { ref, visible } = useScrollReveal();

  return (
    <div ref={ref} className="flex flex-col gap-6 mt-4 lg:mt-12">
      {returnPolicyData.map((tool, index) => {
        const Icon = iconMap[tool.icon];

        return (
          <GeneralCard
            key={tool.id}
            index={index}
            visible={visible}
            icon={<Icon />}
            title={tool.title}
            description={tool.description}
          />
        );
      })}
    </div>
  );
}