import LandingPage from "@/components/landingPage/landingPage";
import { ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";

export default async function Home() {
  const brandRes = await ssrGet<ApiResponse<Brand[]>>("/brands");
  const cityRes = await ssrGet<ApiResponse<City[]>>("/cities");

  const brands = brandRes?.data ?? [];
  const cities = cityRes?.data ?? [];

  return <LandingPage brands={brands} cities={cities} />;
}
