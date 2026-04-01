"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  data: FAQItem[];
};

export default function FAQ({ data }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 my-4 lg:my-10 mx-auto max-w-7xl">
      {data?.map((faq, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className="rounded-xl border border-white/10 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center cursor-pointer p-5 text-left"
            >
              <span className="font-medium text-[#21282C]">{faq.question}</span>

              <FaChevronDown
                className={`transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-all duration-500 ease-in-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 opacity-80 text-sm text-gray-500">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}