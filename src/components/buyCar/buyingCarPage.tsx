"use client";
import CustomInput from "../customInput";
import GeneralButton from "../generalButton";
import Filters from "./filterSection";

const handleSearch = () => {
  console.log("search button clicked");
};

function BuyingCarPage() {
  return (
    <div>
      <div className="flex gap-3 justify-center items-center w-full mt-10 max-w-6xl mx-auto px-4">
        <CustomInput
        onChange={()=>{console.log("ok")}}
        value=""
          showSearchIcon={true}
          placeholder="Search by model, city, or registration year..."
        />

        <GeneralButton className="h-12 w-auto px-6" onClick={handleSearch}>
          Search
        </GeneralButton>
      </div>

      <div className=" grid grid-cols-5 w-full max-w-8xl mx-auto px-10">
        <div className="col-span-1 mx-4 mb-4">
          <Filters />
        </div>
        <div>
            
        </div>
      </div>
    </div>
  );
}

export default BuyingCarPage;
