import {
  HomeIcon,
  UserCircleIcon,
  ShoppingBagIcon,
  PlusCircleIcon,
  TruckIcon,
  ClipboardDocumentListIcon,
  DocumentTextIcon,
  ServerStackIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/solid";
import { Home, Profile, CarrierSearch, CarrierDetail, CreateShipment, Tracking, Shipments, ShippingLabel, LabelHistory } from "@/pages/dashboard";
import { SignIn, SignUp } from "@/pages/auth";

const icon = {
  className: "w-5 h-5 text-inherit",
};

export const routes = [
  {
    layout: "dashboard",
    pages: [
      {
        icon: <HomeIcon {...icon} />,
        name: "dashboard",
        path: "/home",
        element: <Home />,
      },
      {
        icon: <ShoppingBagIcon {...icon} />,
        name: "carrier marketplace",
        path: "/carrier-search",
        element: <CarrierSearch />,
      },
      {
        icon: <PlusCircleIcon {...icon} />,
        name: "create shipment",
        path: "/create-shipment",
        element: <CreateShipment />,
      },
      {
        icon: <TruckIcon {...icon} />,
        name: "tracking",
        path: "/tracking",
        element: <Tracking />,
      },
      {
        icon: <ClipboardDocumentListIcon {...icon} />,
        name: "shipments",
        path: "/shipments",
        element: <Shipments />,
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "shipping label",
        path: "/shipping-label",
        element: <ShippingLabel />,
      },
      {
        icon: <DocumentTextIcon {...icon} />,
        name: "label history",
        path: "/label-history",
        element: <LabelHistory />,
      },
      {
        icon: <UserCircleIcon {...icon} />,
        name: "profile",
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
  {
    title: "auth pages",
    layout: "auth",
    pages: [
      {
        icon: <ServerStackIcon {...icon} />,
        name: "sign in",
        path: "/sign-in",
        element: <SignIn />,
      },
      {
        icon: <RectangleStackIcon {...icon} />,
        name: "sign up",
        path: "/sign-up",
        element: <SignUp />,
      },
    ],
  },
];

export default routes;
