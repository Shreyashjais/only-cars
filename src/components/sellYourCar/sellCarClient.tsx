"use client";

import { message } from "antd";
import { useEffect } from "react";
import { progressBarData, sellCarFaqData } from "@/utils/constant";
import { Brand, City } from "@/utils/interface";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import FAQ from "../general/faq";
import SectionHeader from "../general/sectionHeader";
import FormProgressHeader from "../general/formProgressHeader";
const FirstForm = dynamic(() => import("@/components/sellYourCar/firstForm"));
const SecondForm = dynamic(() => import("@/components/sellYourCar/secondForm"));
const ThirdForm = dynamic(() => import("@/components/sellYourCar/thirdForm"));
const FourthForm = dynamic(() => import("@/components/sellYourCar/fourthForm"));
const FifthForm = dynamic(() => import("@/components/sellYourCar/fifthForm"));

interface Props {
  brands: Brand[];
  cities: City[];
}

function SellCarClient({ brands, cities }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const formSections = [
    <FirstForm key="1" brands={brands} cities={cities} />,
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

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        return true;
      default:
        return false;
    }
  };

  const goToStep = (step: number) => {
    router.replace(`?step=${step}`, { scroll: false });
  };

  const handleNext = () => {
    if (!isStepValid()) {
      message.error("Please fill all the fields");
      return;
    }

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
    <div className=" flex flex-col items-center justify-center">
      <FormProgressHeader
        title="Sell Your Car in"
        highlight="5 Easy Steps"
        steps={progressBarData}
        currentStep={currentStep}
        totalSteps={formSections.length}
        onStepClick={goToStep}
        subtitles={[
          "Valuation",
          "Inspection",
          "Best Price",
        ]}
      />

      <div className="w-11/12 bg-white my-15 m-4 border border-gray-200 rounded-lg px-4 md:px-8 py-6  max-w-6xl">
        {formSections[currentStep - 1]}

        <div className="w-full mt-8">
          <div className="flex gap-3  w-full">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center h-10 lg:h-12 cursor-pointer border justify-center border-gray-300 gap-1 w-full 
                bg-[#FFFFFF] text-black px-4  rounded-lg transition active:scale-95"
              >
                Back
              </button>
            )}

            {currentStep < formSections.length && (
              <button
                onClick={handleNext}
                className="bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white font-semibold px-4  rounded-lg transition active:scale-95"
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
      <SectionHeader
        title="Popular Questions"
        subtitle="Everything you need to know about selling your car."
      />
      <FAQ data={sellCarFaqData} />
    </div>
  );
}

export default SellCarClient;
