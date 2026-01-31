import { serverFetch } from "@/lib/server-fetch";
import { ApiResponse, Brand } from "@/utils/interface";
import dynamic from "next/dynamic";
const BuyingCarPage = dynamic(
  () => import("@/components/buyCar/buyingCarPage")
);

const brandRes = await serverFetch<ApiResponse<Brand[]>>("/brands");

function Page() {
  return (
    <div>
      <BuyingCarPage brands={brandRes.data} />
    </div>
  );
}

export default Page;
