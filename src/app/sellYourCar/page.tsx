import { ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";
import dynamicImport from "next/dynamic";

const SellCarClient = dynamicImport(
  () => import("@/components/sellYourCar/sellCarClient"),
);

export default async function Page() {
  const brandRes = await ssrGet<ApiResponse<Brand[]>>("/brands");
  const cityRes = await ssrGet<ApiResponse<City[]>>("/cities");

  return (
    <SellCarClient
      brands={brandRes.data}
      cities={cityRes.data}
    />
  );
}
