import { StaticImageData } from "next/image";

interface Users {
  userImage: StaticImageData;
  userName: string;
  email: string;
  dateJoined: string;
  itineraryCreated: string;
  status: "user" | "admin";
};

export type { Users };