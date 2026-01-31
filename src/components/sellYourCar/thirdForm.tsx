import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import InspectionSection from "./inspectionSection";
import {
  exteriorSection,
  interiorSection,
  mechanicalSection,
} from "@/utils/constant";
import { useCarInspectionStore } from "@/store/carInspectionStore";
import { useShallow } from "zustand/shallow";

function ThirdForm() {
  const {
    exteriorCondition,
    interiorCondition,
    mechanicalCondition,
    updateExteriorCondition,
    updateInteriorCondition,
    updateMechanicalCondition,
  } = useCarInspectionStore(
    useShallow((state) => ({
      exteriorCondition: state.exteriorCondition,
      interiorCondition: state.interiorCondition,
      mechanicalCondition: state.mechanicalCondition,
      updateExteriorCondition: state.updateExteriorCondition,
      updateInteriorCondition: state.updateInteriorCondition,
      updateMechanicalCondition: state.updateMechanicalCondition,
    }))
  );

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-white bg-[#0051AD] p-3 rounded-full">
          <IoMdCheckmarkCircleOutline size={25} />
        </div>
        <div className="flex flex-col">
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Car condition details
          </div>
          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Help us understand your car better
          </div>
        </div>
      </div>

      <InspectionSection
        {...exteriorSection}
        selected={exteriorCondition}
        onSelect={(field, value) => updateExteriorCondition({ [field]: value })}
      />

      <InspectionSection
        {...interiorSection}
        selected={interiorCondition}
        onSelect={(field, value) => updateInteriorCondition({ [field]: value })}
      />

      <InspectionSection
        {...mechanicalSection}
        selected={mechanicalCondition}
        onSelect={(field, value) =>
          updateMechanicalCondition({ [field]: value })
        }
      />
    </div>
  );
}

export default ThirdForm;
