"use client";

import { FaWallet } from "react-icons/fa";
import Paginate from "../general/pagination";
import Link from "next/link";

const financeData = [
  {
    id: 1,
    title: "2024 Porsche 911 GT3",
    status: "Approved",
    date: "March 12, 2026",
    duration: "60 months",
    rate: "5.99%",
    amount: "$245,000",
  },
  {
    id: 2,
    title: "2023 Range Rover Sport",
    status: "Pending",
    date: "March 16, 2026",
    duration: "48 months",
    rate: "6.49%",
    amount: "$185,000",
  },
];

function MyFinance() {


  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;

  const handlePageChange = () => {
    console.log("page changed");
  };

  return (
    <div className="bg-white text-gray-800 rounded-xl p-2 lg:p-4 w-full flex flex-col min-h-[80vh] h-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Finance Applications</h2>
        <Link href="/finance/approve">
        <button
          className="px-2 lg:px-4 py-1.5 text-sm cursor-pointer font-medium rounded-lg bg-[#0051ad]
           text-white transition-all duration-200 active:scale-95"
        >
          + New
        </button>
        </Link>
     
      </div>

      <div className="flex flex-col gap-4 flex-1 mt-6">
        {financeData.map((item) => {
          const isApproved = item.status === "Approved";

          return (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition gap-3"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-[#0051ad]">
                  <FaWallet />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm lg:text-base">
                      {item.title}
                    </h3>

                    <span
                      className={
                        "text-xs px-2 py-1 rounded-full font-medium " +
                        (isApproved
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600")
                      }
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-1">
                    Applied {item.date} · {item.duration} at {item.rate}
                  </p>
                </div>
              </div>

              <div className="flex justify-between sm:block sm:text-right mt-2 sm:mt-0">
                <p className="text-xs text-gray-400">Loan Amount</p>
                <p className="font-semibold text-base sm:text-lg">
                  {item.amount}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4  justify-center  flex ">
        <Paginate
          current={currentPage}
          total={totalStories}
          pageSize={LIMIT}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
}

export default MyFinance;
