"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { financeProgressData } from "@/utils/constant";
import FirstForm from "./firstForm";
import SecondForm from "./secondForm";
import ThirdForm from "./thirdForm";
import FourthForm from "./fourthForm";
import FifthForm from "./fifthForm";
import FormProgressHeader from "../general/formProgressHeader";
import { useFinanceStore } from "@/store/financeFormStore";
import Link from "next/link";

function FinanceClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const formSections = [
    <FirstForm key="1" />,
    <SecondForm key="2" />,
    <ThirdForm key="3" />,
    <FourthForm key="4" />,
    <FifthForm key="5" />,
  ];

  const currentStep = Math.min(
    Math.max(Number(searchParams.get("step")) || 1, 1),
    formSections.length
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  const goToStep = (step: number) => {
    router.replace(`?step=${step}`, { scroll: false });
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
  const privacyAccepted = useFinanceStore(
    (state) => state.formData.privacyAccepted
  );

  return (
    <div className="flex flex-col items-center justify-center">
      <FormProgressHeader
        title="Get Your Loan in"
        highlight="5 Easy Steps"
        steps={financeProgressData}
        currentStep={currentStep}
        totalSteps={formSections.length}
        onStepClick={goToStep}
        subtitles={["Eligibility", "Details", "Approval"]}
      />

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
                className="bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white font-semibold px-4 rounded-lg transition active:scale-95"
              >
                Continue
              </button>
            )}
            {currentStep === formSections.length - 1 && (
              <Link
                href="/finance/approve?step=5"
                className={`flex items-center justify-center w-full h-10 lg:h-12 font-semibold px-4 rounded-lg
      ${
        privacyAccepted
          ? "bg-[#0051AD] text-white cursor-pointer transition active:scale-95 duration-200"
          : "bg-gray-300 text-gray-500 cursor-not-allowed "
      }
    `}
              >
                Submit
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default FinanceClient;
