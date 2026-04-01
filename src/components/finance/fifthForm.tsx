"use client";

import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";

function FifthForm() {
  return (
    <div className="flex items-center justify-center lg:px-6 bg-white min-h-[50vh]">
      <div className=" max-w-2xl w-full text-center rounded-2xl p-4 lg:p-10 ">
        <div className="flex justify-center mb-6">
          <div className="bg-[#0051AD15] p-5 rounded-full">
            <FaCheckCircle className="text-[#0051AD]" size={40} />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl my-4 font-bold text-[#1F232E]">
          Application Submitted!
        </h1>
        <p className="text-gray-500 my-8 text-sm md:text-base  mx-auto">
          Congratulations! Your finance application has been submitted. A
          dedicated loan specialist will contact you within
          <span className="font-semibold text-[#1F232E]"> 24 hours</span>.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16 w-full">
          <Link
            href="/"
            className="flex items-center justify-center w-full h-10 lg:h-12 border border-gray-300 bg-white text-black px-4 rounded-lg transition active:scale-95"
          >
            Back to Home
          </Link>

          <Link
            href="/buyCars"
            className="flex items-center justify-center w-full h-10 lg:h-12 bg-[#0051AD] text-white font-semibold px-4 rounded-lg transition active:scale-95"
          >
            Browse Cars
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FifthForm;
