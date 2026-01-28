
import SellCarClient from "@/components/sellYourCar/sellCarClient";
import { serverFetch } from "@/lib/serverFetch";
import { ApiResponse, Brand, City } from "@/utils/interface";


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
