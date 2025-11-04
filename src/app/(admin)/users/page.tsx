import AdminHeader from "@/components/admin-header";
import UsersTable from "@/components/tables/users-table";
import { Routes } from "@/constant";

export default function Users() {
  return <section className="users-page w-full">
    <AdminHeader
      heading="Manage Users"
      helpingText="Filter, sort, and access detailed user profiles"
      buttonText="Add new user"
      buttonRoute={Routes.CREATE_AI_TRIPS}
    />
    <UsersTable variant="stylish-table" />
  </section>;
}