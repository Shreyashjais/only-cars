"use client";

import { FaShieldAlt, FaStar } from "react-icons/fa";
import Paginate from "../general/pagination";
import Link from "next/link";

const inspectionData = [
  {
    id: 1,
    title: "2023 Mercedes-AMG GT",
    status: "Upcoming",
    date: "March 25, 2026",
    time: "10:00 AM",
    location: "Sydney CBD",
    package: "Premium Package",
    price: "$449",
    rating: null,
  },
  {
    id: 2,
    title: "2024 BMW M4 Competition",
    status: "Completed",
    date: "March 10, 2026",
    time: "2:00 PM",
    location: "Parramatta",
    package: "Essential Package",
    price: "$299",
    rating: 5,
  },
  {
    id: 3,
    title: "2022 Audi RS6 Avant",
    status: "Completed",
    date: "February 18, 2026",
    time: "11:00 AM",
    location: "North Sydney",
    package: "Dealer Grade Package",
    price: "$649",
    rating: 4,
  },
];

function MyInspection() {

  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;

  const handlePageChange = () => {
    console.log("page changed");
  };
  return (
    <div className="bg-white text-gray-800 rounded-xl p-2 lg:p-4 w-full flex flex-col h-full min-h-[80vh]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Inspections</h2>
        <Link href="/inspection">
        <button
          className="px-4 py-1.5 text-sm cursor-pointer font-medium rounded-lg bg-[#0051ad]
           text-white transition-all duration-200 active:scale-95"
        >
          + Book New
        </button>
        </Link>
       
      </div>
      <div className="flex flex-col gap-4 flex-1 mt-6">
        {inspectionData.map((item) => {
          const isCompleted = item.status === "Completed";

          return (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white border border-gray-200 rounded-xl p-4 hover:shadow-sm transition gap-3"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-lg text-[#0051ad]">
                  <FaShieldAlt />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-sm lg:text-base">
                      {item.title}
                    </h3>

                    <span
                      className={
                        "text-xs px-2 py-1 rounded-full font-medium " +
                        (isCompleted
                          ? "bg-green-100 text-green-600"
                          : "bg-blue-100 text-[#0051ad]")
                      }
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 mt-1">
                    {item.date} · {item.time} · {item.location}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1 mt-2 sm:mt-0">
                <div className="flex justify-between sm:block w-full">
                  <p className="text-xs text-gray-400">{item.package}</p>
                  <p className="font-semibold text-base sm:text-lg text-right">
                    {item.price}
                  </p>
                </div>
                {item.rating && (
                  <div className="flex gap-1 sm:justify-end mt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        size={12}
                        className={
                          i < item.rating ? "text-yellow-400" : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                )}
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

export default MyInspection;
