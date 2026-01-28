import { FaMoneyBillWave, FaPen, FaStar } from "react-icons/fa";
import { FaArrowTrendUp } from "react-icons/fa6";
const data = {
  minValue: "₹8.5L",
  maxValue: "₹9.2L",
  average: "₹8.8L",
  bonus: "+₹0.4L",
};

function FifthForm() {
  return (
    <div>
      <div className="flex items-center gap-4 ">
        <div className="text-white bg-[#0051AD] p-3 rounded-full">
          <FaArrowTrendUp size={25} />
        </div>
        <div className="flex flex-col">
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Get your valuation
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Based on market data and your car&#39;s condition
          </div>
        </div>
      </div>
      <div className="space-y-6">
        <div className="border-2 border-[#0051AD] rounded-xl p-6 mt-6 bg-[#F5F9FF]">
          <p className="text-center text-sm text-gray-600">
            Estimated Market Value
          </p>
 
          <p className="text-center text-3xl md:text-4xl font-bold text-[#0051AD] mt-1">
            {data.minValue} – {data.maxValue}
          </p>

          <p className="text-center text-gray-500 text-sm">
            Based on similar cars in your area
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between bg-[#FFFFFF] py-4 px-3 rounded-2xl text-sm">
              <span className="text-gray-600">Market average</span>
              <span className="font-medium">{data.average}</span>
            </div>

            <div className="flex items-center justify-between bg-[#FFFFFF]  py-4 px-3 rounded-2xl text-sm">
              <span className="text-gray-600">Your condition bonus</span>
              <span className="font-medium text-[#0051AD]">{data.bonus}</span>
            </div>
          </div>
        </div>

        <div className="border-2 flex flex-col border-[#0051AD] rounded-xl p-6 bg-[#F5F9FF]">
          <div>
            <div className="flex items-center gap-2 font-semibold text-[#0051AD]">
              <FaMoneyBillWave />
              Get Instant Offer
            </div>
            <p className="text-sm text-gray-600 mt-1">
              We buy your car instantly at fair market price
            </p>
          </div>

          <div className="flex justify-center">
            <button className="mt-6 w-full max-w-3xl cursor-pointer active:scale-95 transition bg-[#0051AD] text-white py-2 rounded-md font-medium">
              Get Instant Offer
            </button>
          </div>
        </div>

        <div className="border flex flex-col border-gray-200 rounded-xl p-6">
          <div>
          <div className="flex items-center gap-2 font-semibold text-[#0051AD]">
            <FaPen />
            List at Your Price
          </div>
          <p className="text-sm text-gray-600 mt-1">
            List on our marketplace and negotiate directly
          </p>
          </div>
          
           <div className=" flex justify-center ">
           <button className="mt-4 w-full max-w-3xl border cursor-pointer transition-all active:scale-95 border-gray-300 py-2 rounded-md font-medium text-gray-700">
            List My Car
          </button>
           </div>
          
        </div>

        <div className="bg-[#F0F5FF] rounded-xl p-6">
          <div className="flex items-center gap-2 font-semibold text-[#0051AD]">
          <FaStar className="text-yellow-300 " size={25} />
            Boost your listing
          </div>

          <p className="text-sm text-gray-600 mt-1">
            Get 3× more views with featured placement – ₹399 for 7 days
          </p>

          <button className="mt-4 px-3 bg-[#0051AD] cursor-pointer active:scale-95 transition text-white py-2 rounded-lg font-medium">
            Boost Listing
          </button>
        </div>
      </div>
    </div>
  );
}

export default FifthForm;
