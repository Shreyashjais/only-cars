import { inspectionModes, inspectionPoints } from "@/utils/constant";
import { FaLock } from "react-icons/fa";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { useCarInspectionStore } from "@/store/carInspectionStore";


function FourthForm() {
  const inspectionMethod = useCarInspectionStore(
    (state) => state.inspectionMethod
  );

  const setField = useCarInspectionStore((state) => state.setField);
 
  return (
    <div className="">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-3 rounded-full">
          <IoMdCheckmarkCircleOutline size={25} />
        </div>
        <div className="flex flex-col">
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Documents & Inspection
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Help us understand your car better
          </div>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="flex flex-col gap-3">
          <div className="my-4 mt-10 text-[#1F2937] text-lg">Car Documents</div>
          <div className="bg-[#FFFFFF] py-10 flex flex-col justify-center items-center border-2 border-gray-300 border-dashed rounded-2xl">
           
            <div className="font-semibold my-4 text-center">Upload Registration Certificate (RC)</div>
            <div className="text-sm text-gray-400 mb-4 mx-2 text-center">
            Drag & drop or click to upload. Supports JPG, PNG, PDF
            </div>
            <button className="bg-[#F3F4F6] py-2 px-4 rounded-lg  cursor-pointer   active:scale-90 transition-all duration-200">
              Choose File
            </button>
          </div>
          <div className="bg-[#FFFFFF] py-10 mt-4 flex flex-col justify-center items-center border-2 border-gray-300 border-dashed rounded-2xl">
           
            <div className="font-semibold my-4 text-center">Upload Car Insurance Policy</div>
            <div className="text-sm text-gray-400 mb-4 mx-2 text-center">
            Drag & drop or click to upload. Supports JPG, PNG, PDF.
            </div>
            <button className="bg-[#F3F4F6] py-2 px-4 rounded-lg  cursor-pointer   active:scale-90 transition-all duration-200">
              Choose Files
            </button>
          </div>
          <div className="flex gap-2 text-gray-400 items-center justify-center"><FaLock/> Your documents are encrypted and secure</div>
          
        </div>
        <div className="flex flex-col gap-3">
        <div className="my-4 mt-10 text-[#1F2937] text-lg">Choose Your Free Inspection Method</div>
        {inspectionModes.map((item) => {
        const isActive = inspectionMethod === item.id;

        return (
          <div
            key={item.id}
            onClick={() => setField("inspectionMethod", item.id)}
            className={`flex cursor-pointer mb-2 justify-between items-center p-4 border-2 rounded-xl transition 
              ${isActive ? "border-[#0051AD] bg-[#F5F9FF]" : "border-gray-200 bg-white"}
            `}
          >
            <div className="flex items-center gap-3">
              {item.icon}
              <div>
                <div className="font-semibold text-[#1F232E]">{item.title}</div>
                <div className="text-sm text-gray-500">{item.subtitle}</div>
              </div>
            </div>
            <div
              className={` rounded-full border flex items-center justify-center 
                ${isActive ? "border-[#0051AD]" : "border-gray-300"}
              `}
            >
              {isActive && (
                <div className="w-3 h-3 m-1 rounded-full bg-[#0051AD]" />
              )}
            </div>
          </div>
        );
      })}
      <div className=" border-gray-200 rounded-xl mt-6 border-2 p-6">
      <h3 className="text-[#192F60] font-semibold mb-4">
        Our 150-Point Inspection Covers
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-2  gap-y-4">
        {inspectionPoints.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            {item.icon}
            <span className="text-gray-700">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
        </div>
      </div>
    </div>
  );
}

export default FourthForm;
