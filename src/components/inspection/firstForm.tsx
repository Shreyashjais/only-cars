"use client";

import { FaCarSide } from "react-icons/fa";
import CustomInput from "../general/customInput";
import { useInspectionStore } from "@/store/inspectionStore";

function FirstForm() {
  const { formData, updateField } = useInspectionStore();

  const { make, model, year, registrationNumber, vin } = formData;

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaCarSide size={26} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Vehicle Details
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Tell us about the vehicle you&apos;d like inspected
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="Make *"
          placeholder="e.g. Toyota"
          value={make}
          onChange={(e) => updateField("make", e.target.value)}
        />

        <CustomInput
          label="Model *"
          placeholder="e.g. Camry"
          value={model}
          onChange={(e) => updateField("model", e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="Year *"
          placeholder="e.g. 2021"
          value={year}
          onChange={(e) => updateField("year", e.target.value)}
        />

        <CustomInput
          label="Registration Number"
          placeholder="e.g. ABC123"
          value={registrationNumber}
          onChange={(e) => updateField("registrationNumber", e.target.value)}
        />
      </div>
      <CustomInput
        label="VIN (Optional)"
        placeholder="17-character Vehicle Identification Number"
        value={vin}
        onChange={(e) => updateField("vin", e.target.value)}
      />
    </div>
  );
}

export default FirstForm;
