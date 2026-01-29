import { sectionIcons } from "@/utils/constant";
import { InspectionReport } from "@/utils/interface";
import { FaCheckCircle, FaDownload } from "react-icons/fa";

interface Props {
  report: InspectionReport;
}

export default function CarInspection({ report }: Props) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-md lg:text-2xl font-semibold">Inspection Report</h2>

        {report.downloadableReport && (
          <button className="flex items-center gap-2 cursor-pointer transition-all duration-200 active:scale-95 px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold hover:bg-gray-50">
           <FaDownload />
            Download PDF
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-6 bg-gray-50 rounded-xl p-3 lg:p-6">
        <div className="flex items-center gap-6">
          <div className="p-4 rounded-full border-4 border-green-400 flex items-center justify-center text-md lg:text-2xl font-bold text-green-400">
            {report.score}
          </div>

          <div>
            <div className="font-semibold text-gray-900">
              Overall Score: {report.grade}
            </div>
            <div className="text-sm text-gray-600">
              {report.summary}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
        <FaCheckCircle />
          {report.certifiedBy}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {report.sections.map((section, i) => {
          const isWarning = section.statusType === "warning";

          return (
            <div key={i} className="bg-gray-50 rounded-xl p-5 text-center">
              <div
                className={`mx-auto mb-3 h-10 w-10 flex items-center justify-center rounded-full ${
                  isWarning
                    ? "bg-orange-100 text-orange-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {sectionIcons[section.title]}
              </div>

              <div className="font-medium text-gray-900">
                {section.title}
              </div>
              <div className="text-sm text-gray-500">
                {section.status}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
