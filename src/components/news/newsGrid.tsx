"use client";
import { NewsItem } from "@/utils/interface";
import NewsCard from "./newsCard";
import { categories, loveCarsData } from "@/utils/constant";
import CustomTabs from "../general/tabs";
import { useState } from "react";
import Paginate from "../general/pagination";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import GeneralCard from "../landingPage/generalCard";
import Link from "next/link";

interface Props {
  news: NewsItem[];
}

export default function NewsGrid({ news }: Props) {
  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;
  const handlePageChange = () => {
    console.log("page changed");
  };
  const [activeTab, setActiveTab] = useState("All");
  const { ref, visible } = useScrollReveal();
  return (
    <div>
      <div className="flex justify-between gap-3 lg:gap-6 mb-10">
        <div className="w-full lg:w-auto">
          <CustomTabs
            tabs={categories}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {news.map((item) => (
          <Link key={item.id} href={`/news/${item.slug}`}>
            <NewsCard item={item} />
          </Link>
        ))}
      </div>
      <div>
        <Paginate
          current={currentPage}
          total={totalStories}
          pageSize={LIMIT}
          onChange={handlePageChange}
        />
      </div>
      <div className="mt-20" ref={ref}>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mt-6 leading-tight">
          We Love Only Cars, <span className="text-[#0051AD]">because...</span>
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-7 mt-10">
          {loveCarsData.map((item, index) => (
            <GeneralCard
              key={index}
              index={index}
              visible={visible}
              icon={item.icon}
              title={item.title}
              description={item.subtitle}
              color={item.color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
