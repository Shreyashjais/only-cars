
import { serverFetch } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";
import dynamic from "next/dynamic";
const SellCarClient = dynamic(
  () => import("@/components/sellYourCar/sellCarClient"),
);


export default async function Page() {
  const brandRes = await serverFetch<ApiResponse<Brand[]>>("/brands");
  const cityRes = await serverFetch<ApiResponse<City[]>>("/cities");

  return (
    <SellCarClient
      brands={brandRes.data}
      cities={cityRes.data}
    />
  );
}
