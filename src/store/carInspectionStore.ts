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

type CarInspectionState = {
  brand: string;
  model: string;
  yearOfManufacture: number | null;
  variant: string;
  kmDriven: number | null;
  city: string;
  carImages: string[];
  exteriorCondition: ExteriorCondition;
  interiorCondition: InteriorCondition;
  mechanicalCondition: MechanicalCondition;
  rcDocumentLink: string;
  insurancePolicyLink: string;
  inspectionMethod: string;


  setField: <T extends keyof CarInspectionState>(
    field: T,
    value: CarInspectionState[T]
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

const initialState = {
  brand: "",
  model: "",
  yearOfManufacture: null,
  variant: "",
  kmDriven: null,
  city: "",

  carImages: [],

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

  rcDocumentLink: "",
  insurancePolicyLink: "",

  inspectionMethod: "home",
};

export const useCarInspectionStore = create<CarInspectionState>()(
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
      name: "car-inspection-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        ...state,
      }),
    }
  )
);
