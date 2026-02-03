import { tipsData } from "@/utils/constant";
import { FaCamera } from "react-icons/fa";
import { MdOutlineFileUpload } from "react-icons/md";

function SecondForm() {
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-3 rounded-full">
          <FaCamera size={25} />
        </div>
        <div className="flex flex-col">
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Upload photos of your car
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
           Add 6-8 photos for best results.
          </div>
        </div>
      </div>
      <div className="bg-gray-50 py-10 flex flex-col justify-center items-center border-2 border-gray-200 border-dashed rounded-xl">
        <div className="text-gray-500 my-4">
          <MdOutlineFileUpload size={45} />
        </div>
        <div className="font-semibold my-2">Drag & drop photos here</div>
        <div className="text-sm text-gray-500 mb-2">
          or click to browse from your device.
        </div>
        <button className="bg-[#FFFFFF] py-2 px-4 rounded-xl border cursor-pointer mb-10 lg:mb-20 border-gray-200 active:scale-90 transition-all duration-200">
          Choose Files
        </button>
      </div>

      <div className="flex flex-col bg-[#E1EAF4] px-6 py-6 rounded-lg">
        <div className="text-[#063C79] font-semibold text-lg mb-3">📸 Pro tip for best valuation:</div>
        <ul style={{ listStyle: "disc", paddingLeft: "20px" }}>
          {tipsData.map((item, index) => (
            <li className="text-[#063C79] my-2" key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default SecondForm;
