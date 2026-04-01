"use client";

import { privacyPolicyData } from "@/utils/constant";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function PrivacyPolicyClient() {
  const { ref, visible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className="mt-12 space-y-10 flex items-center flex-col"
    >
      {privacyPolicyData.map((item, index) => (
        <div
          key={item.id}
          style={{ transitionDelay: `${index * 120}ms` }}
          className={`max-w-4xl transition-all duration-700 ease-out
          ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="text-xl md:text-2xl font-semibold text-[#21282C]">
            {item.id}. {item.title}
          </h2>

          <p className="text-gray-500 mt-3 leading-relaxed text-sm md:text-base">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}