"use client";

import { FaUser } from "react-icons/fa";
import CustomInput from "../general/customInput";
import { useFinanceStore } from "@/store/financeFormStore";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function SecondForm() {
  const { formData, updateField } = useFinanceStore();

  const { firstName, lastName, email, phone, dateOfBirth, residentialAddress } =
    formData;
  const selectedDOB = dateOfBirth ? new Date(dateOfBirth) : null;
  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaUser size={24} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Personal Details
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            We need a few details about you
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="First Name *"
          placeholder="Enter first name"
          value={firstName}
          onChange={(e) => updateField("firstName", e.target.value)}
        />

        <CustomInput
          label="Last Name *"
          placeholder="Enter last name"
          value={lastName}
          onChange={(e) => updateField("lastName", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CustomInput
          label="Email *"
          placeholder="Enter email"
          value={email}
          type="email"
          onChange={(e) => updateField("email", e.target.value)}
        />

        <CustomInput
          label="Phone *"
          placeholder="Enter phone"
          value={phone}
          type="tel"
          onChange={(e) => updateField("phone", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <span className="text-xs md:text-sm font-medium text-gray-700">
            Date of Birth *
          </span>

          <DatePicker
            selected={selectedDOB}
            onChange={(date: Date | null) => {
              if (date) {
                updateField("dateOfBirth", date.toISOString());
              }
            }}
            maxDate={new Date()}
            showYearDropdown
            scrollableYearDropdown
            yearDropdownItemNumber={100}
            portalId="root"
            placeholderText="Select your date of birth"
            className="w-full border     rounded-xl border-gray-300 px-3 py-2 h-10 lg:h-12 outline-none
            transition-all duration-200 text-sm md:text-base
            placeholder:text-xs md:placeholder:text-sm   focus:outline-none focus:border-[#0051AD]"
          />
        </div>

        <CustomInput
          label="Residential Address *"
          placeholder="Enter your address"
          value={residentialAddress}
          onChange={(e) => updateField("residentialAddress", e.target.value)}
        />
      </div>
    </div>
  );
}

export default SecondForm;
