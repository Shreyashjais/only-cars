import React from "react";
import { AiFillInfoCircle } from "react-icons/ai";
import { FaCamera } from "react-icons/fa";

type Option = {
  label: string;
  value: string;
};

type Field = {
  name: string;
  label: string;
  options: Option[];
};

interface Props {
  icon?: React.ReactNode;
  title: string;
  fields: Field[];
  photoText?: string;

  selected: Record<string, string>;
  onSelect: (field: string, value: string) => void;
}

export default function InspectionSection({
  icon,
  title,
  fields,
  photoText,
  selected,
  onSelect,
}: Props) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 my-4">
      <div className="flex items-center gap-2 mb-6">
        {icon}
        <h2 className="text-lg text-[#192F60]">{title}</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {fields.map((field) => (
          <div key={field.name} className="mb-4">
            <div className="flex gap-2 items-center">
              <p className="text-gray-600 mb-2">{field.label}</p>
              <AiFillInfoCircle className="text-gray-400 mb-2" size={18} />
            </div>

            <div className="flex gap-2 flex-wrap">
              {field.options.map((opt) => {
                const isActive = selected[field.name] === opt.value;

                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSelect(field.name, opt.value)}
                    className={`border-2 px-6 py-2 rounded-md cursor-pointer transition
                      ${
                        isActive
                          ? "border-[#0B57D0] bg-[#EFF6FF] text-[#0B57D0]"
                          : "border-gray-200 hover:bg-blue-50"
                      }
                    `}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {photoText && (
        <button
          type="button"
          className="text-blue-600 cursor-pointer flex gap-2 items-center text-sm mt-2"
        >
          <FaCamera />
          {photoText}
        </button>
      )}
    </div>
  );
}
