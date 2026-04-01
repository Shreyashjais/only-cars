"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface FinanceFormData {
  loanAmount: string;
  loanPurpose: string;
  creditScoreRange: string;

  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  residentialAddress: string;

  employmentStatus: string;
  employerName: string;
  industry: string;
  annualIncome: string;
  timeAtCurrentJob: string;

  driversLicenseUrl: string;
  payslipsUrls: string[];
  bankStatementsUrls: string[];
  proofOfAddressUrl: string;
  privacyAccepted: boolean;
}

interface FinanceStore {
  formData: FinanceFormData;

  updateField: <K extends keyof FinanceFormData>(
    field: K,
    value: FinanceFormData[K]
  ) => void;

  resetForm: () => void;
}

const initialState: FinanceFormData = {
  loanAmount: "",
  loanPurpose: "",
  creditScoreRange: "",
  privacyAccepted:false,

  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  residentialAddress: "",

  employmentStatus: "",
  employerName: "",
  industry: "",
  annualIncome: "",
  timeAtCurrentJob: "",

  driversLicenseUrl: "",
  payslipsUrls: [],
  bankStatementsUrls: [],
  proofOfAddressUrl: "",
};

export const useFinanceStore = create<FinanceStore>()(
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

      resetForm: () =>
        set({
          formData: initialState,
        }),
    }),
    {
      name: "finance-form-storage", 
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        formData: state.formData,
      }),
    }
  )
);