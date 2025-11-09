import { userTableData } from "@/constant";
import { DataTable } from "../data-table/data-table";
import { columns } from "../table-columns/users-table-columns";

export default function UsersTable({ variant }: { variant: string; }) {
  return <DataTable showPagination variant={"stylish-table"} data={userTableData} columns={columns} />;
};