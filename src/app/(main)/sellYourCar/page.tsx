import { ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";
import dynamicImport from "next/dynamic";

const SellCarClient = dynamicImport(
  () => import("@/components/sellYourCar/sellCarClient")
);

export default async function Page() {
  const [brandRes, cityRes] = await Promise.all([
    ssrGet<ApiResponse<Brand[]>>("/brands"),
    ssrGet<ApiResponse<City[]>>("/cities"),
  ]);
  // if (!brandRes || !cityRes) {
  //   throw new Error("Failed to fetch initial data");
  // }

  const brands = brandRes?.data ?? [];
  const cities = cityRes?.data ?? [];

  return <SellCarClient brands={brands} cities={cities} />;
}
