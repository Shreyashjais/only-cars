"use client";
import SmallHeader from "../general/smallHeader";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { financeCards, financeWorkingCards } from "@/utils/constant";
import { FaCheckCircle } from "react-icons/fa";
import GeneralCard from "../landingPage/generalCard";
import FooterPagesHeader from "../footerPages/footerpagesHeader";
import Image from "next/image";
import Link from "next/link";

function FinanceInfo() {
  const color = "#0f6f7c";
  const lightBg = `${color}15`;

  const { ref: financeRef, visible: financeVisible } = useScrollReveal();
  const { ref: workingRef, visible: workingVisible } = useScrollReveal();


  return (
    <div className="bg-white py-10 lg:py-15 px-6 flex flex-col justify-center items-center">
      <div className="max-w-7xl mx-auto items-start">
        <div className="flex lg:flex-row flex-col">
          <FooterPagesHeader
            badge="Car Finance Made Simple"
            title="Drive Your Dream Car "
            highlight="Today"
            description="Get pre-approved finance in minutes. Compare rates from 30+ lenders
            and find the perfect loan for your next vehicle."
            buttonText="Get Pre-Approved"
            alignLeft
              href="/finance/approve"
          />
          <Image
            src="/assets/finance.jpg"
            alt="Finance"
            width={500}
            height={350}
            priority
            className="mx-auto"
          />
        </div>

        <div className="mt-12">
          <SmallHeader title="Why Finance With Us?" color="#105F7A" />

          <div
            ref={financeRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-10"
          >
            {financeCards.map((item, index) => (
              <GeneralCard
                key={index}
                index={index}
                visible={financeVisible}
                icon={item.icon}
                title={item.title}
                description={item.subtitle}
                color={item.color}
              />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <SmallHeader title="How It Works?" color="#105F7A" />

          <div
            ref={workingRef}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-7 mt-10"
          >
            {financeWorkingCards.map((item, index) => (
              <GeneralCard
                key={index}
                index={index}
                visible={workingVisible}
                icon={item.icon}
                title={item.title}
                description={item.subtitle}
                color={item.color}
              />
            ))}
          </div>
        </div>

        <div className="flex mx-auto py-10 rounded-xl items-center max-w-3xl justify-center flex-col gap-2 mt-10 bg-white">
          <span
            style={{ backgroundColor: lightBg }}
            className="text-[#0f6f7c] font-semibol text-sm rounded-full"
          >
            <FaCheckCircle size={38} />
          </span>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-6 leading-tight">
            Ready to Get Started?
          </h1>

          <p className="text-gray-500 mt-3 max-w-2xl text-center">
            Join thousands of Indians who&apos;ve found their perfect car
            finance solution through OnlyCars.
          </p>
          <Link href="/finance/approve">
            <button className="bg-[#0051AD] mt-2 h-10 lg:h-12 cursor-pointer text-white font-semibold px-4 rounded-xl transition active:scale-95">
              Get Pre-Approved
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FinanceInfo;
