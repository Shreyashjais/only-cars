"use client";

import { FaUpload, FaFileAlt, FaShieldAlt } from "react-icons/fa";
import { useFinanceStore } from "@/store/financeFormStore";
type DocumentField =
  | "driversLicenseUrl"
  | "payslipsUrls"
  | "bankStatementsUrls"
  | "proofOfAddressUrl";

const documents: {
  key: DocumentField;
  title: string;
  subtitle: string;
}[] = [
  {
    key: "driversLicenseUrl",
    title: "Driver's License",
    subtitle: "Front & back scan",
  },
  {
    key: "payslipsUrls",
    title: "Recent Payslips",
    subtitle: "Last 2 payslips",
  },
  {
    key: "bankStatementsUrls",
    title: "Bank Statements",
    subtitle: "Last 90 days",
  },
  {
    key: "proofOfAddressUrl",
    title: "Proof of Address",
    subtitle: "Utility bill or rates notice",
  },
];

function FourthForm() {
  const updateField = useFinanceStore((state) => state.updateField);
  const privacyAccepted = useFinanceStore(
    (state) => state.formData.privacyAccepted
  );

  const handleUpload = (field: DocumentField) => {
    const fakeUrl = "https://cdn.onlycars.com/document.pdf";
    updateField(field, fakeUrl);
  };

  return (
    <div className="flex flex-col gap-8 w-full">
      <div className="flex items-center gap-4">
        <div className="text-white bg-[#0051AD] p-2 rounded-full">
          <FaUpload size={22} />
        </div>

        <div>
          <div className="text-[#1F232E] font-semibold text-xl md:text-3xl">
            Upload Documents
          </div>

          <div className="text-[#626C84] text-sm md:text-lg ml-1">
            Upload required documents to finalise your application
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {documents.map((doc) => (
          <div
            key={doc.key}
            className="flex items-center justify-between border-2 border-gray-200 rounded-xl px-2 lg:px-6 py-5 hover:border-[#0051AD] transition"
          >
            <div className="flex items-center gap-2 lg:gap-4">
              <div className="bg-[#F5F9FF] p-2 lg:p-3 rounded-full">
                <FaFileAlt className="text-[#0051AD]" />
              </div>

              <div>
                <div className="font-medium text-[#1F232E]">{doc.title}</div>

                <div className="text-sm text-gray-500">{doc.subtitle}</div>
              </div>
            </div>

            <button
              onClick={() => handleUpload(doc.key)}
              className="bg-[#0051AD] cursor-pointer text-white px-5 py-2 rounded-full text-sm font-medium transition active:scale-95"
            >
              Upload
            </button>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => updateField("privacyAccepted", e.target.checked)}
          className="mt-1 accent-[#0051AD]"
        />

        <p className="text-sm text-gray-500">
          I agree to the Terms & Conditions and authorise OnlyCars to perform a
          credit check and share my information with the lenders for the purpose
          of this loan application.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div>
          {" "}
          <FaShieldAlt size={18} className="text-[#0051AD]" />
        </div>

        <span className="text-gray-500 text-sm">
          Your documents are encrypted and stored securely. We never share them
          without your consent.
        </span>
      </div>
    </div>
  );
}

export default FourthForm;
