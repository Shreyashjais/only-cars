"use client";

import { message } from "antd";
import { useEffect } from "react";
import { GoDotFill } from "react-icons/go";
import { progressBarData } from "@/utils/constant";
import { Brand, City } from "@/utils/interface";
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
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
      <div className="flex w-full pt-12 md:pt-20 pb-6 lg:pb-10 flex-col items-center justify-center bg-linear-to-r from-[#F2F8FF] to-[#DCEBFF]">
        <div className="flex gap-3 text-center">
          <h1 className="text-[#1F232E] text-md md:text-2xl lg:text-5xl font-semibold">
            Sell Your Car in
          </h1>
          <h1 className="text-[#0051AD] text-md md:text-2xl lg:text-5xl font-semibold">
            5 Easy Steps
          </h1>
        </div>

        <div className="flex gap-1  md:gap-2 text-sm md:text-lg my-4  text-[#626C84] items-center justify-between">
          <div className="text-center">Get instant valuation</div>
          <div>
            <GoDotFill />
          </div>
          <div className="text-center">Free home inspection</div>
          <div>
            <GoDotFill />
          </div>
          <div className="text-center">Best price guaranteed</div>
        </div>

        <div className="relative max-w-3xl w-full px-3 lg:px-6 py-3 md:py-6">
          <div className="w-full h-2 md:h-3 bg-[#54545A] rounded-full">
            <div
              className="md:h-3 h-2 bg-[#0051AD] rounded-full transition-all duration-300"
              style={{
                width: `${(currentStep / formSections.length) * 100}%`,
              }}
            ></div>
          </div>
          <div className="flex w-full justify-between items-center ">
            {progressBarData.map((item) => (
              <button
                key={item.key}
                onClick={() => goToStep(item.key)}
                className={`text-sm lg:text-md mt-2 cursor-pointer transition-colors duration-300
              ${
                item.key <= currentStep
                  ? "text-[#545A5A] font-medium"
                  : "text-[#626C84]"
              }
            `}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-11/12 bg-white my-15 m-4 border border-gray-200 rounded-lg px-4 md:px-8 py-6  max-w-6xl">
        {formSections[currentStep - 1]}

        <div className="w-full mt-8">
          <div className="flex gap-3  w-full">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center h-10 lg:h-12 cursor-pointer border justify-center border-gray-300 gap-1 w-full bg-[#FFFFFF] text-black px-4  rounded-lg transition active:scale-95"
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
    </div>
  );
}

export default SellCarClient;
