"use client";

import { Modal, message } from "antd";
import CustomInput from "../general/customInput";
import CustomDropdown from "../general/customDropdown";
import { useState } from "react";
import useTransform from "@/hooks/useTransform";
import { AxiosError } from "axios";
import { CreateLeadResponse, LeadPayload, LeadType } from "./types/types";
import useApi from "@/hooks/useApi";
import { ApiResponse, UsedCar, UsedCarsPaginated } from "@/utils/interface";

interface AddLeadModalProps {
  open: boolean;
  onClose: () => void;
}

interface ApiErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

const leadTypeItems: { key: LeadType; label: string }[] = [
  { key: "price", label: "Price" },
  { key: "callback", label: "Callback" },
  { key: "test_drive", label: "Test Drive" },
];

function AddLeadModal({ open, onClose }: AddLeadModalProps) {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [type, setType] = useState<LeadType | null>(null);
  const [typeLabel, setTypeLabel] = useState<string>("Select");
  const [usedCarsData] = useApi<ApiResponse<UsedCarsPaginated>>("/cars/used");
  const usedCars: UsedCar[] = usedCarsData?.data.data ?? [];

  const [selectedCarLabel, setSelectedCarLabel] = useState("Select");
  const [selectedCarId, setSelectedCarId] = useState<number | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<number | null>(
    null
  );

  const carDropdownItems = usedCars.map((car) => ({
    key: car.id.toString(),
    label: `${car.brand.name} ${car.model.name}`,
  }));

  const handleCarSelect = (key: string) => {
    const car = usedCars.find((c) => c.id === Number(key));
    if (!car) return;

    setSelectedCarId(car.id);
    setSelectedVariantId(car.car_variant_id);
    setSelectedCarLabel(`${car.brand.name} ${car.model.name}`);
  };
  const { create, isPending } = useTransform<CreateLeadResponse>("/leads", {
    onSuccess: () => {
      message.success("Lead submitted successfully");
      resetForm();
      onClose();
    },
    onError: (error: Error) => {
      const axiosError = error as AxiosError<ApiErrorResponse>;
      const backendMessage =
        axiosError.response?.data?.message || "Failed to submit lead";
      message.error(backendMessage);
    },
  });

  const resetForm = () => {
    setName("");
    setPhone("");
    setType(null);
    setTypeLabel("Select");
    setSelectedCarLabel("Select");
    setSelectedCarId(null);
    setSelectedVariantId(null);
  };

  const handleTypeChange = (key: string) => {
    const selected = leadTypeItems.find((item) => item.key === key);
    if (selected) {
      setType(selected.key);
      setTypeLabel(selected.label);
    }
  };

  const handleSubmit = async () => {
    if (!type) {
      return message.error("Please select type");
    }

    if (!name.trim()) {
      return message.error("Name is required");
    }

    if (!phone.trim()) {
      return message.error("Mobile number is required");
    }

    if (phone.length !== 10) {
      return message.error("Mobile number must be 10 digits");
    }

    const payload: LeadPayload = {
      type,
      name: name.trim(),
      phone,
    };
    if (selectedCarId) {
      payload.used_car_id = selectedCarId;
    }

    if (selectedVariantId) {
      payload.car_variant_id = selectedVariantId;
    }

    await create({ data: payload });
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      title={
        <div className="text-lg md:text-xl font-bold text-[#21282C]">
          Please enter the details
        </div>
      }
    >
      <div className="space-y-5 mt-4">
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            How can we assist you?
          </span>
          <CustomDropdown
            label={typeLabel}
            items={leadTypeItems}
            onSelect={handleTypeChange}
            selectedKey={type ?? undefined}
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Name
          </span>
          <CustomInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Mobile Number
          </span>
          <CustomInput
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="e.g. 9876543210"
            maxLength={10}
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm md:text-base font-medium text-[#1F232E]">
            Select Car
          </span>
          <CustomDropdown
            label={selectedCarLabel}
            items={carDropdownItems}
            onSelect={handleCarSelect}
            selectedKey={selectedCarId?.toString()}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isPending}
          className="bg-[#0051AD] w-full h-10 lg:h-12 cursor-pointer text-white font-semibold px-4 rounded-lg transition active:scale-95 disabled:opacity-60"
        >
          {isPending ? "Submitting..." : "Submit"}
        </button>
      </div>
    </Modal>
  );
}

export default AddLeadModal;
