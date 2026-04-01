"use client";

import { GoDotFill } from "react-icons/go";

interface ProgressItem {
  key: number;
  label: string;
}

interface Props {
  title: string;
  highlight: string;
  steps: ProgressItem[];
  currentStep: number;
  totalSteps: number;
  onStepClick: (step: number) => void;
  subtitles?: string[];
}

export default function FormProgressHeader({
  title,
  highlight,
  steps,
  currentStep,
  totalSteps,
  onStepClick,
  subtitles = [],
}: Props) {
  return (
    <div className="flex w-full pt-12 md:pt-20 pb-6 lg:pb-10 flex-col items-center justify-center bg-linear-to-r from-[#F2F8FF] to-[#DCEBFF]">
      <div className="flex gap-3 text-center">
        <h1 className="text-[#1F232E] text-md md:text-2xl lg:text-5xl font-semibold">
          {title}
        </h1>

        <h1 className="text-[#0051AD] text-md md:text-2xl lg:text-5xl font-semibold">
          {highlight}
        </h1>
      </div>

      {subtitles.length > 0 && (
        <div className="flex gap-1 md:gap-2 text-sm md:text-lg my-4 text-[#626C84] items-center justify-between flex-wrap">
          {subtitles.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="text-center">{item}</div>

              {index !== subtitles.length - 1 && (
                <GoDotFill className="text-[#626C84]" />
              )}
            </div>
          ))}
        </div>
      )}

      <div className="relative max-w-3xl w-full px-3 lg:px-6 py-3 md:py-6">
        <div className="w-full h-2 md:h-3 bg-[#54545A] rounded-full">
          <div
            className="md:h-3 h-2 bg-[#0051AD] rounded-full transition-all duration-300"
            style={{
              width: `${(currentStep / totalSteps) * 100}%`,
            }}
          />
        </div>

        <div className="flex w-full justify-between items-center">
          {steps.map((item) => (
            <button
              key={item.key}
              onClick={() => onStepClick(item.key)}
              className={`text-sm lg:text-md mt-2 cursor-pointer transition-colors duration-300
                ${
                  item.key <= currentStep
                    ? "text-[#545A5A] font-medium"
                    : "text-[#626C84]"
                }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
