import BuyingCarPage from "@/components/buyCar/buyingCarPage"
import { serverFetch } from "@/lib/serverFetch";
import { ApiResponse, Brand } from "@/utils/interface";

const brandRes = await serverFetch<ApiResponse<Brand[]>>("/brands");


function Page() {
  return (
    <div>
      <BuyingCarPage brands={brandRes.data}/>
    </div>
  )
}

export default Page