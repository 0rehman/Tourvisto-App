import { latestTripsBookingData, latestUserSignupData } from "@/constant";
import { DataTable } from "../data-table/data-table";
import { columns } from "../table-columns/latest-trips-booking-columns";

export default function LatestTripBookingTable() {
  return <div className="dashboard-table">
    <DataTable
      data={latestTripsBookingData}
      columns={columns}
    />
  </div>
}