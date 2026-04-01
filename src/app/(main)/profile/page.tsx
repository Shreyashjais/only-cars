import ListContainer from "@/components/profile/listContainer";
import ProfileCard from "@/components/profile/profileCard";

function page() {
  return (
    <div className="bg-white py-5 lg:py-10 px-6">
      <div className="max-w-7xl mx-auto items-start">
        <ProfileCard />
        <ListContainer />
      </div>
    </div>
  );
}

export default page;
