import { latestUserSignupData } from "@/constant";
import { DataTable } from "../data-table/data-table";
import { columns } from "../table-columns/latest-user-sign-up-columns";

export default function LastestUserSignupTable() {
  return <div className="dashboard-table">
    <DataTable
      data={latestUserSignupData}
      columns={columns}
    />
  </div>
}