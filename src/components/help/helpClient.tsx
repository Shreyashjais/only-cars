"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { helpPageData } from "@/utils/constant";
import GeneralCard from "@/components/landingPage/generalCard";
import { FaCarSide, FaDollarSign } from "react-icons/fa6";
import { FiBookOpen, FiSearch } from "react-icons/fi";

const iconMap = {
  finance: FaDollarSign,
  sell: FaCarSide,
  search: FiSearch,
  research: FiBookOpen,
};

export default function HelpClient() {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10"
    >
      {helpPageData.map((tool, index) => {
        const Icon = iconMap[tool.icon];

        return (
          <GeneralCard
            key={tool.id}
            index={index}
            visible={visible}
            icon={<Icon />}
            title={tool.title}
            description={tool.description}
            center
            button={{
              text: tool.buttonText,
              href: tool.href,
            }}
          />
        );
      })}
    </div>
  );
}