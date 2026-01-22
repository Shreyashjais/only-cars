import LandingPage from "@/components/landingPage/landingPage";
import { serverFetch } from "@/lib/serverFetch";
import { ApiResponse, Brand, City } from "@/utils/interface";


export default async function Home() {
  const brandRes = await serverFetch<ApiResponse<Brand[]>>("/brands");
  const cityRes = await serverFetch<ApiResponse<City[]>>("/cities");

  return (
    <LandingPage
      brands={brandRes.data}
      cities={cityRes.data}
    />
  );
}
