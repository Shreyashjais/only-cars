"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type InspectionLocation =
  | "sydneyCBD"
  | "melbourneCentral"
  | "brisbaneSouth"
  | "mobileInspection";

export type InspectionTimeSlot =
  | "9:00 AM"
  | "10:30 AM"
  | "12:00 PM"
  | "1:30 PM";

export type InspectionPlan = "essential" | "premium" | "dealer"| null;

export interface InspectionFormData {
  plan: InspectionPlan | null;

  make: string;
  model: string;
  year: string;

  registrationNumber: string;
  vin: string;

  location: InspectionLocation | null;

  preferredDate: string;
  timeSlot: InspectionTimeSlot | null;
}

interface InspectionStore {
  formData: InspectionFormData;

  updateField: <K extends keyof InspectionFormData>(
    field: K,
    value: InspectionFormData[K]
  ) => void;

  resetForm: () => void;

  setPlan: (plan: InspectionPlan | null) => void;
}

const initialState: InspectionFormData = {
  plan: null,

  make: "",
  model: "",
  year: "",

  registrationNumber: "",
  vin: "",

  location: null,

  preferredDate: "",
  timeSlot: null,
};

export const useInspectionStore = create<InspectionStore>()(
  persist(
    (set) => ({
      formData: initialState,

      updateField: (field, value) =>
        set((state) => ({
          formData: {
            ...state.formData,
            [field]: value,
          },
        })),

      resetForm: () => set({ formData: initialState }),

      setPlan: (plan) =>
        set((state) => ({
          formData: {
            ...state.formData,
            plan,
          },
        })),
    }),
    {
      name: "inspection-storage", 
    }
  )
);