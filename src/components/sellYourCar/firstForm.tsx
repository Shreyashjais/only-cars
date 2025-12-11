
import { FaCarSide } from "react-icons/fa";
import CustomDropdown from "../customDropdown";
import CustomInput from "../customInput";

const menuItems = [
  { key: "1", label: "Profile" },
  { key: "2", label: "Settings" },
  { key: "3", label: "Logout" },
];

function FirstForm() {
  return (
    <div className="flex flex-col  gap-8 w-full ">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaCarSide size={30} />
        </div>
        <div className="flex flex-col">
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Tell us about your car
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Basic Information to get started
          </div>
        </div>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">Brand</span>
          <CustomDropdown items={menuItems} label="Select Brand" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">Model</span>
          <CustomInput onChange={()=>{console.log("ok")}}
        value="" placeholder="e.g., Swift, Creta" />
        </div>
      </div>

     
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">Year of Manufacture</span>
          <CustomDropdown items={menuItems} label="Select year" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">Variant</span>
          <CustomInput onChange={()=>{console.log("ok")}}
        value="" placeholder="e.g., VXI, SX" />
        </div>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">Kilometers Driven</span>
          <CustomInput onChange={()=>{console.log("ok")}}
        value="" placeholder="e.g., 35000" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">City</span>
          <CustomDropdown items={menuItems} label="Select city" />
        </div>
      </div>
    </div>
  );
}

export default FirstForm;
