import AdminHeader from "@/components/admin-header";
import DashboardCard from "@/components/dashboard-card";
import DashboardContentWrapper from "@/components/dashboard-content-wrapper";
import LatestTripBookingTable from "@/components/tables/latest-trips-booking-table";
import LastestUserSignupTable from "@/components/tables/latest-user-signup-table";
import TripCard from "@/components/trip-card";
import TripTrendCharts from "@/components/trips-trend-chart";
import UserGrowthChart from "@/components/user-growth-chart";
import Wrapper from "@/components/wrapper";
import { Routes } from "@/constant";

export default function Dashboard() {
  return <section className="dashboard-wrapper w-full">
    <AdminHeader
      heading="Welcome Adrian 👋 "
      helpingText="Track activity, trends, and popular destinations in real time"
      buttonText="Create a trip"
      buttonRoute={Routes.CREATE_AI_TRIPS}
    />
    <Wrapper>
      <DashboardCard />
      <DashboardCard heading="Total Trips" stat="3,210" negative change="-2%" />
      <DashboardCard heading="Active Users Today" stat="520" change="2%" />
    </Wrapper>
    <Wrapper heading="Trips" className="sm:grid-cols-3 lg:grid-cols-4 gap-5 mb-6">
      <TripCard />
      <TripCard />
      <TripCard />
      <TripCard />
    </Wrapper>
    <Wrapper className="sm:grid-cols-1 lg:grid-cols-2 gap-y-6 gap-x-[22px]">
      <DashboardContentWrapper heading="User Growth">
        <UserGrowthChart />
      </DashboardContentWrapper>
      <DashboardContentWrapper heading="Trip Trends">
        <TripTrendCharts />
      </DashboardContentWrapper>
      <DashboardContentWrapper className="px-[32px] dashboard-table-content-wrap" heading="Latest user signups">
        <LastestUserSignupTable />
      </DashboardContentWrapper>
      <DashboardContentWrapper className="px-[32px] dashboard-table-content-wrap" heading="Latest trip bookings">
        <LatestTripBookingTable />
      </DashboardContentWrapper>
    </Wrapper>
  </section>
}