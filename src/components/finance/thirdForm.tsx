"use client";

import { FaBriefcase } from "react-icons/fa";
import CustomInput from "../general/customInput";
import { useFinanceStore } from "@/store/financeFormStore";

const employmentStatuses = [
  { id: "fullTime", label: "Full-Time" },
  { id: "partTime", label: "Part-Time" },
  { id: "selfEmployed", label: "Self-Employed" },
  { id: "contract", label: "Contract" },
];

function ThirdForm() {
  const { formData, updateField } = useFinanceStore();

  const {
    employmentStatus,
    employerName,
    industry,
    annualIncome,
    timeAtCurrentJob,
  } = formData;

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaBriefcase size={24} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Employment Details
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Tell us about your employment and income
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-sm md:text-base font-medium text-[#1F232E]">
          Employment Status
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {employmentStatuses.map((item) => {
            const isActive = employmentStatus === item.id;

            return (
              <div
                key={item.id}
                onClick={() => updateField("employmentStatus", item.id)}
                className={`flex cursor-pointer justify-between items-center p-3 lg:p-4 border-2 rounded-xl transition
                  ${
                    isActive
                      ? "border-[#0051AD] bg-[#F5F9FF]"
                      : "border-gray-200 bg-white"
                  }
                `}
              >
                <div className="font-medium text-sm lg:text-md text-[#1F232E]">
                  {item.label}
                </div>

                <div
                  className={`w-6 h-6 rounded-full border flex items-center justify-center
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="Employer Name *"
          placeholder="Enter employer name"
          value={employerName}
          onChange={(e) => updateField("employerName", e.target.value)}
        />

        <CustomInput
          label="Industry"
          placeholder="Enter industry"
          value={industry}
          onChange={(e) => updateField("industry", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="Annual Income (before tax) *"
          placeholder="Enter annual income"
          value={annualIncome}
          onChange={(e) => updateField("annualIncome", e.target.value)}
        />

        <CustomInput
          label="Time at Current Job *"
          placeholder="e.g. 2 years"
          value={timeAtCurrentJob}
          onChange={(e) => updateField("timeAtCurrentJob", e.target.value)}
        />
      </div>
    </div>
  );
}

export default ThirdForm;
