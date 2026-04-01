"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { inspectionProgressData } from "@/utils/constant";
import FirstForm from "./firstForm";
import SecondForm from "./secondForm";
import ThirdForm from "./thirdForm";
import FourthForm from "./fourthForm";
import FormProgressHeader from "../general/formProgressHeader";
import { useInspectionStore } from "@/store/inspectionStore";
import { SiTicktick } from "react-icons/si";
import Link from "next/link";

export default function InspectionClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = useInspectionStore((state) => state.formData.plan);
  const planLabels = {
    essential: "Essential Inspection",
    premium: "Premium Inspection",
    dealer: "Dealer Inspection",
  };

  const formSections = [
    <FirstForm key="1" />,
    <SecondForm key="2" />,
    <ThirdForm key="3" />,
    <FourthForm key="4" />,
  ];

  const currentStep = Math.min(
    Math.max(Number(searchParams.get("step")) || 1, 1),
    formSections.length
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const goToStep = (step: number) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("step", step.toString());

    router.replace(`?${params.toString()}`, {
      scroll: false,
    });
  };

  const handleNext = () => {
    if (currentStep < formSections.length) {
      goToStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <FormProgressHeader
        title="Buy Your Inspection Plan in"
        highlight="4 Easy Steps"
        steps={inspectionProgressData}
        currentStep={currentStep}
        totalSteps={formSections.length}
        onStepClick={goToStep}
        subtitles={["Vehicle", "Location", "Payment", "Confirmation"]}
      />
      {plan && currentStep !== formSections.length && (
        <div className="w-11/12 max-w-6xl mt-6 px-6 py-4 border border-[#0051AD] bg-[#F5F9FF] rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-[#0051AD] text-white p-2 rounded-full text-sm">
              <SiTicktick size={22} />
            </div>

            <div>
              <div className="text-sm text-gray-500">Selected Plan</div>
              <div className="text-lg font-semibold text-[#1F232E]">
                {planLabels[plan]}
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="w-11/12 bg-white border border-gray-200 rounded-lg px-8 py-6 max-w-6xl my-15 m-4">
        {formSections[currentStep - 1]}
        {currentStep !== formSections.length && (
          <div className="flex gap-3 mt-8">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center h-10 lg:h-12 cursor-pointer border justify-center border-gray-300 gap-1 w-full 
                bg-[#FFFFFF] text-black px-4  rounded-lg transition active:scale-95"
              >
                Back
              </button>
            )}
            {currentStep < formSections.length - 1 && (
              <button
                onClick={handleNext}
                className="bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white font-semibold px-4 
                 rounded-lg transition active:scale-95"
              >
                Continue
              </button>
            )}
            {currentStep === formSections.length - 1 &&
              (() => {
                const params = new URLSearchParams(searchParams.toString());
                params.set("step", "4");

                return (
                  <Link
                    href={`/inspection/buy?${params.toString()}`}
                    className="flex items-center justify-center w-full h-10 lg:h-12 bg-[#0051AD] text-white font-semibold px-4 rounded-lg transition active:scale-95"
                  >
                    Pay
                  </Link>
                );
              })()}
          </div>
        )}
      </div>
    </div>
  );
}
