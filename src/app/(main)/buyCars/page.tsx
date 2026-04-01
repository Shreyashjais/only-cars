import { ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand } from "@/utils/interface";
import dynamicImport from "next/dynamic";

const BuyingCarPage = dynamicImport(
  () => import("@/components/buyCar/buyingCarPage")
);

export default async function Page() {
  const brandRes = await ssrGet<ApiResponse<Brand[]>>("/brands");
  // if (!brandRes) {
  //   throw new Error("Failed to fetch initial data");
  // }

  const brands = brandRes?.data?? [];

  return <BuyingCarPage brands={brands} />;
}
