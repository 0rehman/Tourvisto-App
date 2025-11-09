import AdminHeader from "@/components/admin-header";
import PaginationFooter from "@/components/pagination-footer";
import TripCard from "@/components/trip-card";
import Wrapper from "@/components/wrapper";
import { Routes } from "@/constant";

export default function Trips() {
  return (<section className="trips-page w-full">
    <AdminHeader
      buttonRoute={Routes.CREATE_AI_TRIPS}
      buttonText="Create a Trip"
      heading="Trips"
      helpingText="View and generate AI travel plans"
    />
    <Wrapper heading="Trips" className="sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-6">
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
    </Wrapper>
    <PaginationFooter />
  </section>);
}