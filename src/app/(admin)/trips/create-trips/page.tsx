import AdminHeader from "@/components/admin-header";
import CreateTripForm from "@/components/forms/create-trip-form";
import CustomSelect from "@/components/Select";
import { Form } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Routes } from "@/constant";

export default function CreateTrips() {
  return <section className="create-trips-page w-full">
    <AdminHeader
      heading="Add new Trips"
      helpingText="View and generate AI travel plans"
      buttonText="Create a trip"
      buttonRoute={Routes.BASE}
      disableButton
    />
    <CreateTripForm />
  </section>;
}