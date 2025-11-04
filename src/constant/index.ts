import { LatestUserSignUp } from "@/types/latest-user-signup";
import { Calendar, Home, Inbox } from "lucide-react";
import avatarImageOne from "@/assets/images/avatar-1.png";
import avatarImageTwo from "@/assets/images/avatar-2.png";
import bookingImageOne from "@/assets/images/image-one.png";
import bookingImageTwo from "@/assets/images/image-two.png";
import { LatestTripsBooking } from "@/types/latest-trips-booking";
import { Users } from "@/types/users-table";

const Routes = {
  BASE: "/",
  Dashboard: "/dashboard",
  ALL_USER: "/users",
  AI_TRIPS: "/trips",
  CREATE_AI_TRIPS: "create-trips",
};

const sidebarItems = [
  {
    title: "Dashboard",
    url: Routes.Dashboard,
    icon: Home,
  },
  {
    title: "All Users",
    url: Routes.ALL_USER,
    icon: Calendar,
  },
  {
    title: "AI Trips",
    url: Routes.AI_TRIPS,
    icon: Inbox,
  },
];

const tagColors = [
  {
    tagTitle: "mountains",
    textColor: "#027A48",
    bgColor: "#ECFDF3"
  },
  {
    tagTitle: "city",
    textColor: "#6941C6",
    bgColor: "#F3F0FB"
  },
  {
    tagTitle: "solo travel",
    textColor: "#026AA2",
    bgColor: "#F0F9FF"
  },
  {
    tagTitle: "budget",
    textColor: "#363F72",
    bgColor: "#F8F9FC"
  },
  {
    tagTitle: "luxury",
    textColor: "#C11574",
    bgColor: "#F7EDF6"
  },
  {
    tagTitle: "beach",
    textColor: "#175CD3",
    bgColor: "#E9F3FB"
  },
  {
    tagTitle: "sports",
    textColor: "#B93815",
    bgColor: "#FFF4ED"
  },
  {
    tagTitle: "adventurous",
    textColor: "#C01048",
    bgColor: "#FFF1F3"
  },
];

export const latestUserSignupData: LatestUserSignUp[] = [
  {
    userImage: avatarImageOne,
    name: "James Anderson",
    itineraryCreated: "12",
  },
  {
    userImage: avatarImageTwo,
    name: "Michael Johnson",
    itineraryCreated: "21",
  },
];

export const latestTripsBookingData: LatestTripsBooking[] = [
  {
    tripImage: bookingImageOne,
    tripTitle: "Thornridge Cir. Shiloh",
    travelDate: "Jun 02 - Jun 12",
  },
  {
    tripImage: bookingImageTwo,
    tripTitle: "Thornridge Cir. Shiloh",
    travelDate: "Jun 02 - Jun 12",
  },
];

export const userTableData: Users[] = [
  {
    userImage: avatarImageOne,
    userName: "James Anderson",
    email: "olivia@jsmastery.pro",
    dateJoined: "Jan 6, 2022",
    itineraryCreated: '12',
    status: "user",
  },
  {
    userImage: avatarImageTwo,
    userName: "Michael Johnson",
    email: "phoenix@jsmastery.pro",
    dateJoined: "Jan 6, 2022",
    itineraryCreated: '21',
    status: "user",
  },
];


export { sidebarItems, Routes, tagColors };