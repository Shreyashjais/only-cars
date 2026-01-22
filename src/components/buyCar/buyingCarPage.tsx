"use client";

import { useState } from "react";
import { Drawer, type MenuProps } from "antd";
import CustomInput from "../general/customInput";
import GeneralButton from "../general/generalButton";
import BuyCarCardsContainer from "./buyCarCardsContainer";
import Filters from "./filterSection";
import CustomDropdown from "../general/customDropdown";
import { CiFilter } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import Paginate from "../general/pagination";

const handleSearch = () => {
  console.log("search button clicked");
};

function BuyingCarPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Recommended");
  //Will change this later while api integration
  const currentPage=1;
  const totalStories=200;
  const LIMIT= 4;
  const handlePageChange= ()=>{
    console.log("page changed")
  }

 
  const sortItems = [
    { key: "recommended", label: "Recommended" },
    { key: "latest", label: "Latest Listings" },
    { key: "price_low_high", label: "Price: Low to High" },
    { key: "price_high_low", label: "Price: High to Low" },
    { key: "year_new_old", label: "Year: New to Old" },
    { key: "mileage_low_high", label: "Mileage: Low to High" },
  ];

  const handleSortChange: MenuProps["onClick"] = ({ key }) => {
    const selected = sortItems.find((i) => i?.key === key);
    if (selected && "label" in selected) {
      setSortBy(selected.label as string);
    }
  };

  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div>
      <div className="flex gap-3 justify-center items-center w-full mt-10 max-w-6xl mx-auto px-4">
        <CustomInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          showSearchIcon
          placeholder="Search by model, city, or registration year..."
        />

        <GeneralButton className="h-12 px-6" onClick={handleSearch}>
          Search
        </GeneralButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 w-full max-w-8xl mx-auto px-5">
        <div className="hidden xl:flex justify-center lg:col-span-1 mb-4">
          <Filters />
        </div>

        <div className="col-span-5 xl:col-span-4 my-8 w-full flex flex-col gap-4">
          <div className="flex items-center mb-6">
            <button
              onClick={() => setShowDrawer(true)}
              className="cursor-pointer xl:hidden flex"
            >
              <CiFilter size={30} />
            </button>
            <div className="w-56 ml-auto">
              <CustomDropdown
                label={sortBy}
                items={sortItems}
                placement="bottomRight"
                onSelect={handleSortChange}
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
      <Drawer
        placement="left"
        open={showDrawer}
        onClose={() => setShowDrawer(false)}
        width={400}
        className="xl:hidden"
        closable={false}
        bodyStyle={{
          padding: 0,
          overflow: "hidden",
        }}
      >
        <div className="flex items-center justify-end px-4 h-12 ">
          <button
            className="cursor-pointer"
            onClick={() => setShowDrawer(false)}
          >
            <RxCross2 size={20} />
          </button>
        </div>

        <div className="h-[calc(100vh-48px)] scrollable-content overflow-y-auto px-4 py-2">
          <Filters />
        </div>
      </Drawer>
    </div>
  );
}

export default BuyingCarPage;
