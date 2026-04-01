"use client";

import { buyingToolsData } from "@/utils/constant";
import SectionHeader from "../general/sectionHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { FaDollarSign, FaCarSide } from "react-icons/fa";
import { FiSearch, FiBookOpen } from "react-icons/fi";
import GeneralCard from "./generalCard";

const iconMap = {
  finance: FaDollarSign,
  sell: FaCarSide,
  search: FiSearch,
  research: FiBookOpen,
};

export default function BuyingToolsSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section ref={ref} className="bg-white my-10">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader title="Buying Tools" alignLeft />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6 lg:mt-12 p-2">
          {buyingToolsData.map((tool, index) => {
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
      </div>
    </section>
  );
}
