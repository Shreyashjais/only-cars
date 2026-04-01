"use client";

import { InspectionPlan } from "@/utils/interface";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";

interface Props {
  plan: InspectionPlan;
  visible: boolean;
  index: number;
}

export default function InspectionCard({ plan, visible, index }: Props) {
  const color = "#0f6f7c";
  const lightBg = `${color}15`;

  return (
    <div
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`relative flex flex-col p-8 rounded-2xl transition-all duration-700 ease-out shadow-sm hover:shadow-md bg-white
      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
      `}
    >
      {plan.popular && (
        <span
          style={{ backgroundColor: lightBg }}
          className="absolute z-10 -top-3 left-1/2 -translate-x-1/2 text-xs px-4 py-1 font-semibold text-[#0f6f7c] rounded-full bg-white"
        >
          Most Popular
        </span>
      )}

      <h3 className="text-[#21282C] text-lg font-semibold">{plan.title}</h3>

      <div className="mt-3">
        <span className="text-4xl font-bold text-[#21282C]">${plan.price}</span>
        <span className="text-gray-500 text-sm ml-1">/ inspection</span>
      </div>

      <ul className="mt-6 space-y-3 flex-1">
        {plan.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-3 text-gray-500 text-sm">
            <FaCheck className="text-[#3bba69]" />
            {feature}
          </li>
        ))}
      </ul>
      <Link href={`/inspection/buy?plan=${plan.title.toLowerCase()}`}>
        <button
          className={`mt-8 w-full h-10 lg:h-12 px-4 font-semibold transition active:scale-95 cursor-pointer
        ${
          plan.popular
            ? "bg-[#0051AD] text-white rounded-xl"
            : "flex items-center justify-center gap-1 border border-gray-300 bg-white text-black rounded-lg"
        }`}
        >
          {plan.buttonText}
        </button>
      </Link>
    </div>
  );
}
