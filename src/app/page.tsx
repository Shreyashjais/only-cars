import LandingPage from "@/components/landingPage/landingPage";
import {  ssrGet } from "@/lib/server-fetch";
import { ApiResponse, Brand, City } from "@/utils/interface";



export default async function Home() {
  const brandRes = await ssrGet<ApiResponse<Brand[]>>("/brands");
  const cityRes = await ssrGet<ApiResponse<City[]>>("/cities");

  return <LandingPage brands={brandRes.data} cities={cityRes.data} />;
}
