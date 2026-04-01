"use client";

import { useState } from "react";
import CustomInput from "../general/customInput";
import GeneralButton from "../general/generalButton";
import CustomDropdown from "../general/customDropdown";
import { CiFilter } from "react-icons/ci";
import Paginate from "../general/pagination";
import { newsData, sortItems } from "@/utils/constant";
import { Brand } from "@/utils/interface";
import dynamic from "next/dynamic";
import NewsSection from "../landingPage/newsSection";

const FiltersDrawer = dynamic(() => import("./filterDrawer"));
const Filters = dynamic(() => import("./filterSection"));
const BuyCarCardsContainer = dynamic(() => import("./buyCarCardsContainer"));

const handleSearch = () => {
  console.log("search button clicked");
};

function BuyingCarPage({ brands }: { brands: Brand[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSortKey, setSelectedSortKey] = useState<string>(
    sortItems[0]?.key ?? ""
  );

  const selectedSortLabel =
    sortItems.find((item) => item.key === selectedSortKey)?.label ??
    "Recommended";

  //Will change this later while api integration
  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;
  const handlePageChange = () => {
    console.log("page changed");
  };

  const handleSortChange = (key: string) => {
    setSelectedSortKey(key);
  };

  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div>
      <div className="flex gap-3 justify-center items-center w-full mt-6 lg:mt-10 max-w-6xl mx-auto px-4">
        <CustomInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          showSearchIcon
          placeholder="Search by model, city, or registration year..."
          className=""
        />
        <GeneralButton className="px-6 " onClick={handleSearch}>
          Search
        </GeneralButton>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 w-full max-w-8xl mx-auto px-5">
        {!showDrawer && (
          <div className="hidden xl:flex justify-center lg:col-span-1 mb-4 lg:mr-4">
            <Filters brands={brands} />
          </div>
        )}

        <div className="col-span-5 xl:col-span-4 my-8 w-full flex flex-col gap-4">
          <div className="flex items-center mb-4 lg:mb-6">
            <button
              onClick={() => setShowDrawer(true)}
              className="cursor-pointer xl:hidden flex"
            >
              <CiFilter size={30} className="text-gray-400" />
            </button>
            <div className="w-56 ml-auto">
              <CustomDropdown
                label={selectedSortLabel}
                items={sortItems}
                onSelect={handleSortChange}
                selectedKey={selectedSortKey}
              />
            </div>
          </div>
          <BuyCarCardsContainer />
          <div>
            <Paginate
              current={currentPage}
              total={totalStories}
              pageSize={LIMIT}
              onChange={handlePageChange}
            />
          </div>
        </div>
      </div>
      <FiltersDrawer
        brands={brands}
        open={showDrawer}
        onClose={() => setShowDrawer(false)}
      />
      <NewsSection
        title="Car News"
        news={newsData}
        subtitle="Stay updated with the latest news from the automotive world."
      />
    </div>
  );
}

export default BuyingCarPage;
