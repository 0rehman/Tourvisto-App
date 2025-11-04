"use client"

import { ColumnDef } from "@tanstack/react-table";
import TableImageCell from "../table-image-cell";
import { Users } from "@/types/users-table";
import { Button } from "../ui/button";
import { Trash2 } from "lucide-react";
import trashIcon from "@/assets/images/trash.svg";
import Image from "next/image";

export const columns: ColumnDef<Users>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <TableImageCell
          image={user.userImage}
          text={user.userName}
        />
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email Address",
  },
  {
    accessorKey: "dateJoined",
    header: "Date Joined",
  },
  {
    accessorKey: "itineraryCreated",
    header: "Itinerary Created",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      let selectedColor;
      const status = row.original.status;
      if (status === "user") {
        selectedColor = { color: "#027A48", backgroundColor: "#ECFDF3" };
      } else {
        selectedColor = { color: "#344054", backgroundColor: "#F2F4F7" };
      }
      return <span style={selectedColor} className="status-span">{row.original.status}</span>
    },
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <button
          onClick={() => console.log('user', user.email)}
          className="cursor-pointer hover:opacity-50 duration-300 ease-in"
        >
          <Image
            src={trashIcon}
            height={24}
            width={24}
            className="size-[24x]"
            alt="Reload Page"
          />
        </button>
      );
    },
  }
];