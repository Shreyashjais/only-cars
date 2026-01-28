import { IoMdCheckmarkCircleOutline } from 'react-icons/io'
import InspectionSection from './inspectionSection'
import { exteriorSection, interiorSection, mechanicalSection } from '@/utils/constant'
import { useState } from "react";

type SectionState = Record<string, string>;

function ThirdForm() {
  const [exterior, setExterior] = useState<SectionState>({});
  const [interior, setInterior] = useState<SectionState>({});
  const [mechanical, setMechanical] = useState<SectionState>({});

  const updateSection = (
    setter: React.Dispatch<React.SetStateAction<SectionState>>
  ) => (field: string, value: string) =>
    setter((prev) => ({ ...prev, [field]: value }));

  return (
    <div className=''>
      <div className="flex items-center gap-4  mb-6">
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
        selected={exterior}
        onSelect={updateSection(setExterior)}
      />

      <InspectionSection
        {...interiorSection}
        selected={interior}
        onSelect={updateSection(setInterior)}
      />

      <InspectionSection
        {...mechanicalSection}
        selected={mechanical}
        onSelect={updateSection(setMechanical)}
      />
    </div>
  );
}

export default ThirdForm;
