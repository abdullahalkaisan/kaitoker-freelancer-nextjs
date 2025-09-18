import FreelancerCard from "../(components)/cards/FreelancerCard";
import FilterCategory from "../(components)/filter-category/FilterCategory";
import TopBar from "../(components)/topbar/TopBar";



export default function Home() {
  return (
    <div className="min-h-screen">
      <TopBar />
      {/* <PageMenu/> */}
      <FilterCategory />
      <FreelancerCard />
      <FreelancerCard />
      <FreelancerCard />
    </div>
  );
}
