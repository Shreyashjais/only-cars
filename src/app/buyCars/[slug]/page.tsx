import { carDetailData } from "@/utils/constant";
import { CarDetail } from "@/utils/interface";
import Breadcrumbs from "@/components/general/breadcrumbs";
import dynamic from "next/dynamic";
const SingleCarPage = dynamic( () => import("@/components/buyCar/singleCarPage"),);

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function BuyCarSlugPage({ params }: PageProps) {
  
  const car: CarDetail = carDetailData;

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Buy Cars", href: "/buyCars" },
    { label: car.title, href: `/buycars/${car.slug}` },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumbs items={breadcrumbItems} />
      <SingleCarPage car={car} />
    </div>
  );
}
