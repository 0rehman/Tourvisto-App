"use client";

import { ColumnDef } from "@tanstack/react-table";
import TableImageCell from "../table-image-cell";
import { LatestTripsBooking } from "@/types/latest-trips-booking";

export const columns: ColumnDef<LatestTripsBooking>[] = [
  {
    accessorKey: "booking",
    header: "Booking",
    cell: ({ row }) => {
      const trip = row.original;
      return (
        <TableImageCell
          image={trip.tripImage}
          text={trip.tripTitle}
        />
      );
    },
  },
  {
    accessorKey: "travelDate",
    header: "Travel Dates",
  },
];