import { carDetailData } from "@/utils/constant";
import Image from "next/image";
import { FaCarSide, FaCog } from "react-icons/fa";
import { BsDownload } from "react-icons/bs";
import {
  IoDocumentTextOutline,
  IoFlameOutline,
  IoPersonOutline,
  IoSettingsOutline,
  IoShieldCheckmarkOutline,
  IoSpeedometerOutline,
} from "react-icons/io5";
import { ReactNode } from "react";
import CarMediaSection from "@/components/buyCar/carMedia";
import CarPriceCard from "@/components/buyCar/carPriceCard";
import SimilarCards from "@/components/buyCar/similarCard";
import Breadcrumbs from "@/components/general/breadcrumbs";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function BuyCarSlugPage({ params }: PageProps) {
  console.log("Opened slug:", params.slug);

  const car = carDetailData;

  const specIcons: Record<string, ReactNode> = {
    owner: <IoPersonOutline />,
    kms: <IoSpeedometerOutline />,
    fuel: <IoFlameOutline />,
    registration: <IoDocumentTextOutline />,
    insurance: <IoShieldCheckmarkOutline />,
    gear: <IoSettingsOutline />,
  };

  const sectionIcons: Record<string, ReactNode> = {
    Engine: <FaCog />,
    Tires: <IoSpeedometerOutline />,
    Transmission: <IoSettingsOutline />,
    Exterior: <FaCarSide />,
  };

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Buy Cars", href: "/buyCars" },
    { label: car.title, href:`/buycars/${car.slug}` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
       <Breadcrumbs items={breadcrumbItems} />
      <div className="grid grid-cols-3 gap-6">
      
        <div className="col-span-3 lg:col-span-2">
          <Image
            src={car.gallery.images[0]}
            alt={car.slug}
            width={1200}
            loading="lazy"
            height={800}
            className="w-full h-[420px] object-cover rounded-xl"
          />
        </div>

        
       <div className="col-span-3 lg:col-span-1"><CarPriceCard car={car} /></div> 

       
        <div className="col-span-3 space-y-10 mt-10">
        <div className="w-full max-w-2xl"> <CarMediaSection images={car.gallery.images} /></div>
          <section>
        
            <h2 className="text-2xl font-semibold mb-4">Overview</h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
              {car.overview.description}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6">
              {car.specs.map((spec, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="text-blue-600 text-xl mt-1">
                    {specIcons[spec.icon]}
                  </div>

                  <div className="text-sm">
                    <div className="text-gray-500">{spec.label}</div>
                    <div className=" text-[#1f2937] font-semibold">
                      {spec.value}
                    </div>
                   
                   
                  </div>
                </div>
              ))}
            </div>
          </section>

          
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">
                Inspection Report
              </h2>

              {car.inspectionReport.downloadableReport && (
                <button className="flex font-semibold items-center cursor-pointer transition-all active:scale-95 duration-200 gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm  hover:bg-gray-50">
                  <BsDownload />
                  Download PDF
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-full border-4 border-[#4ADE80] flex items-center justify-center text-2xl font-bold text-[#4ADE80]">
                  {car.inspectionReport.score}
                </div>

                <div>
                  <div className="font-semibold text-gray-900">
                    Overall Score: {car.inspectionReport.grade}
                  </div>
                  <div className="text-sm text-gray-600">
                    {car.inspectionReport.summary}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[#16A34A] font-semibold text-sm">
                <IoShieldCheckmarkOutline />
                {car.inspectionReport.certifiedBy}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {car.inspectionReport.sections.map(
                (section, i: number) => {
                  const isWarning =
                    section.statusType === "warning";

                  return (
                    <div
                      key={i}
                      className="bg-gray-50 rounded-xl p-5 text-center"
                    >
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
                      <div
                        className={`text-sm text-gray-500`}
                      >
                        {section.status}
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </section>
        </div>
      </div>

      <div><SimilarCards/></div>
    </div>
  );
}


