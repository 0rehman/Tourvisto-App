"use client"

import { LatestUserSignUp } from "@/types/latest-user-signup";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import TableImageCell from "../table-image-cell";

export const columns: ColumnDef<LatestUserSignUp>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <TableImageCell
          image={user.userImage}
          text={user.name}
        />
      );
    },
  },
  {
    accessorKey: "itineraryCreated",
    header: "Itinerary Created",
  },
];