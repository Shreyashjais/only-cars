"use client";

import Image from "next/image";
import { FaEye, FaEnvelope } from "react-icons/fa";
import Paginate from "../general/pagination";
import Link from "next/link";

const carsData = [
  {
    id: 1,
    title: "2022 Porsche 718 Cayman GT4",
    price: "$189,900",
    views: 1247,
    enquiries: 18,
    date: "Feb 15, 2026",
    status: "Active",
    image: "/assets/banner.jpg",
  },
  {
    id: 2,
    title: "2021 BMW M2 Competition",
    price: "$89,500",
    views: 832,
    enquiries: 12,
    date: "Mar 1, 2026",
    status: "Active",
    image: "/assets/car.jpeg",
  },
];

function MyListedCars() {
  const currentPage = 1;
  const totalStories = 200;
  const LIMIT = 4;

  const handlePageChange = () => {
    console.log("page changed");
  };

  return (
    <div className="bg-white text-gray-800 rounded-xl p-2 lg:p-4 w-full flex  flex-col h-full min-h-[80vh] ">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">My Listed Cars</h2>
        <Link href="/sellYourCar">
          <button className="px-4 py-1.5 text-sm cursor-pointer font-medium rounded-lg bg-[#0051ad] text-white transition-all duration-200 active:scale-95">
            + List Car
          </button>
        </Link>
      </div>
      <div className="flex flex-col gap-4 flex-1">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-6 ">
          {carsData.map((car) => {
            const isSold = car.status === "Sold";
            return (
              <div
                key={car.id}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-md transition"
              >
                <div className="relative overflow-hidden h-48">
                  <Image
                    src={car.image}
                    alt={car.title}
                    width={500}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />

                  <span
                    className={
                      "absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium " +
                      (isSold
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600")
                    }
                  >
                    {car.status}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm lg:text-base mb-1">
                    {car.title}
                  </h3>

                  <p className="text-[#0051ad] font-semibold text-lg mb-2">
                    {car.price}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FaEye size={16} /> {car.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <FaEnvelope size={14} /> {car.enquiries} enquiries
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>Listed {car.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 justify-center w-full flex">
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

export default MyListedCars;
