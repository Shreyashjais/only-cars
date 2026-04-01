import LandingPage from "@/components/landingPage/landingPage";
import { ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";

export default async function Home() {
  const [brandRes, cityRes] = await Promise.all([
    ssrGet<ApiResponse<Brand[]>>("/brands"),
    ssrGet<ApiResponse<City[]>>("/cities"),
  ]);

  // if (!brandRes || !cityRes) {
  //   throw new Error("Failed to fetch initial data");
  // }

  const brands = brandRes?.data?? [];
  const cities = cityRes?.data ?? [];

  return <LandingPage brands={brands} cities={cities} />;
}
