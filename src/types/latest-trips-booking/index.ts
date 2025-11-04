import { StaticImageData } from "next/image";

interface LatestTripsBooking {
  tripImage: StaticImageData;
  tripTitle: string;
  travelDate: string;
};

export type { LatestTripsBooking };