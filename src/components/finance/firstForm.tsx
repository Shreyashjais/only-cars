"use client";

import { FaCalculator } from "react-icons/fa";
import CustomInput from "../general/customInput";
import { useFinanceStore } from "@/store/financeFormStore";

const loanPurposes = [
  { id: "Personal Use", label: "Personal Use" },
  { id: "Business Use", label: "Business Use" },
  { id: "Rideshare", label: "Rideshare" },
  { id: "Fleet Vehicle", label: "Fleet Vehicle" },
];

const creditScores = [
  { id: "800+", title: "Excellent", subtitle: "800+" },
  { id: "650-799", title: "Good", subtitle: "650-799" },
  { id: "below-650", title: "Fair", subtitle: "Below 650" },
];

function FirstForm() {
  const { formData, updateField } = useFinanceStore();

  const { loanAmount, loanPurpose, creditScoreRange } = formData;

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaCalculator size={26} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Loan Eligibility
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Let&apos;s check what you may qualify for
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-sm md:text-base font-medium text-[#1F232E]">
          How much do you need to borrow? *
        </span>

        <CustomInput
          min={5000}
          max={100000}
          value={loanAmount}
          onChange={(e) => updateField("loanAmount", e.target.value)}
          placeholder="e.g., 35000"
        />

        <span className="text-xs text-gray-500">
          Between $5,000 and $100,000
        </span>
      </div>

      <div className="flex flex-col gap-3">
  <span className="text-sm md:text-base font-medium text-[#1F232E]">
    Loan Purpose
  </span>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {loanPurposes.map((item) => {
      const isActive = loanPurpose === item.id;

      return (
        <div
          key={item.id}
          onClick={() => updateField("loanPurpose", item.id)}
          className={`flex cursor-pointer justify-between items-center p-2 lg:p-4 border-2 rounded-xl transition
            ${
              isActive
                ? "border-[#0051AD] bg-[#F5F9FF]"
                : "border-gray-200 bg-white"
            }`}
        >
          <div className="font-medium lg:text-md text-sm text-[#1F232E]">
            {item.label}
          </div>
          <div
            className={`w-6 h-6 rounded-full border flex items-center justify-center transition
              ${isActive ? "border-[#0051AD]" : "border-gray-300"}
            `}
          >
            <div
              className={`w-3 h-3 rounded-full transition
                ${isActive ? "bg-[#0051AD]" : "bg-transparent"}
              `}
            />
          </div>
        </div>
      );
    })}
  </div>
</div>

      <div className="flex flex-col gap-3">
  <span className="text-sm md:text-base font-medium text-[#1F232E]">
    Credit Score Range
  </span>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {creditScores.map((item) => {
      const isActive = creditScoreRange === item.id;

      return (
        <div
          key={item.id}
          onClick={() => updateField("creditScoreRange", item.id)}
          className={`flex cursor-pointer flex-col items-center justify-between p-5 border-2 rounded-xl transition
            ${
              isActive
                ? "border-[#0051AD] bg-[#F5F9FF]"
                : "border-gray-200 bg-white"
            }
          `}
        >
    
          <div
            className={`w-6 h-6 rounded-full border flex items-center justify-center transition
              ${isActive ? "border-[#0051AD]" : "border-gray-300"}
            `}
          >
            <div
              className={`w-3 h-3 rounded-full transition
                ${isActive ? "bg-[#0051AD]" : "bg-transparent"}
              `}
            />
          </div>

          <div className="mt-4 flex flex-col items-center">
            <div className="font-semibold text-[#1F232E]">{item.title}</div>
            <div className="text-sm text-gray-500">{item.subtitle}</div>
          </div>
        </div>
      );
    })}
  </div>
</div>
    </div>
  );
}

export default FirstForm;
