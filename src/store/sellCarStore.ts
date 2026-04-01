"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type ExteriorCondition = {
  paintCondition: string;
  tyreTread: string;
  images: string[];
};

type InteriorCondition = {
  seatCondition: string;
  airConditioning: string;
  images: string[];
};

type MechanicalCondition = {
  engineStatus: string;
  serviceHistory: string;
};

type SellCarState = {
  brand: string;
  model: string;
  yearOfManufacture: number | null;
  variant: string;
  kmDriven: number | null;
  city: string;

  vehicleImages: string[];

  exteriorCondition: ExteriorCondition;
  interiorCondition: InteriorCondition;
  mechanicalCondition: MechanicalCondition;

  registrationDocument: string;
  insuranceDocument: string;

  inspectionType: string;

  setField: <T extends keyof SellCarState>(
    field: T,
    value: SellCarState[T]
  ) => void;

  updateExteriorCondition: (
    data: Partial<ExteriorCondition>
  ) => void;

  updateInteriorCondition: (
    data: Partial<InteriorCondition>
  ) => void;

  updateMechanicalCondition: (
    data: Partial<MechanicalCondition>
  ) => void;

  resetStore: () => void;
};

const initialState: Omit<
  SellCarState,
  | "setField"
  | "updateExteriorCondition"
  | "updateInteriorCondition"
  | "updateMechanicalCondition"
  | "resetStore"
> = {
  brand: "",
  model: "",
  yearOfManufacture: null,
  variant: "",
  kmDriven: null,
  city: "",

  vehicleImages: [],

  exteriorCondition: {
    paintCondition: "",
    tyreTread: "",
    images: [],
  },

  interiorCondition: {
    seatCondition: "",
    airConditioning: "",
    images: [],
  },

  mechanicalCondition: {
    engineStatus: "",
    serviceHistory: "",
  },

  registrationDocument: "",
  insuranceDocument: "",

  inspectionType: "home",
};

export const useSellCarStore = create<SellCarState>()(
  persist(
    (set) => ({
      ...initialState,

      setField: (field, value) =>
        set(() => ({
          [field]: value,
        })),

      updateExteriorCondition: (data) =>
        set((state) => ({
          exteriorCondition: {
            ...state.exteriorCondition,
            ...data,
          },
        })),

      updateInteriorCondition: (data) =>
        set((state) => ({
          interiorCondition: {
            ...state.interiorCondition,
            ...data,
          },
        })),

      updateMechanicalCondition: (data) =>
        set((state) => ({
          mechanicalCondition: {
            ...state.mechanicalCondition,
            ...data,
          },
        })),

      resetStore: () => set(initialState),
    }),
    {
      name: "sell-car-storage",
      storage: createJSONStorage(() => localStorage),

    
      partialize: (state) => ({
        ...state,
      }),
    }
  )
);