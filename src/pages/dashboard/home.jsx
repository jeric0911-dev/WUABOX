import React from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Card,
  CardHeader,
  CardBody,
  Button,
} from "@material-tailwind/react";
import {
  TruckIcon,
  ClockIcon,
  PlusCircleIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { StatisticsCard } from "@/widgets/cards";

export function Home() {
  // Overview cards data
  const overviewCards = [
    {
      color: "blue",
      icon: TruckIcon,
      title: "Active Shipments",
      value: "24",
      footer: {
        color: "text-green-500",
        value: "+12%",
        label: "than last week",
      },
    },
    {
      color: "orange",
      icon: ClockIcon,
      title: "Pending Orders",
      value: "8",
      footer: {
        color: "text-blue-500",
        value: "3 new",
        label: "today",
      },
    },
    {
      color: "green",
      icon: CheckCircleIcon,
      title: "Completed",
      value: "156",
      footer: {
        color: "text-green-500",
        value: "+18%",
        label: "this month",
      },
    },
    {
      color: "purple",
      icon: MapPinIcon,
      title: "Total Routes",
      value: "42",
      footer: {
        color: "text-blue-500",
        value: "Active",
        label: "routes",
      },
    },
  ];

  // Quick actions
  const quickActions = [
    {
      title: "Create New Shipment",
      description: "Start a new delivery request",
      icon: PlusCircleIcon,
      color: "blue",
      link: "/",
    },
    {
      title: "Track Package",
      description: "Track your shipment status",
      icon: MagnifyingGlassIcon,
      color: "green",
      link: "/dashboard/tables",
    },
  ];

  // Recent activity feed
  const recentActivity = [
    {
      id: 1,
      type: "shipment",
      action: "Shipment delivered",
      details: "Package #12345 delivered to New York, US",
      time: "2 hours ago",
      status: "success",
      icon: CheckCircleIcon,
    },
    {
      id: 2,
      type: "order",
      action: "New order received",
      details: "Order #12346 from London, UK to Paris, FR",
      time: "5 hours ago",
      status: "pending",
      icon: ClockIcon,
    },
    {
      id: 3,
      type: "shipment",
      action: "Shipment in transit",
      details: "Package #12344 is on the way to Tokyo, JP",
      time: "1 day ago",
      status: "active",
      icon: TruckIcon,
    },
    {
      id: 4,
      type: "order",
      action: "Order cancelled",
      details: "Order #12343 was cancelled by customer",
      time: "2 days ago",
      status: "cancelled",
      icon: XCircleIcon,
    },
  ];

  // Main features navigation
  const mainFeatures = [
    {
      title: "Marketplace",
      description: "Browse available delivery requests",
      icon: MapPinIcon,
      link: "/marketplace",
    },
    {
      title: "My Shipments",
      description: "View all your shipments",
      icon: TruckIcon,
      link: "/dashboard/tables",
    },
    {
      title: "Profile",
      description: "Manage your account settings",
      icon: CheckCircleIcon,
      link: "/dashboard/profile",
    },
  ];

  return (
    <div className="mt-12">
      {/* Overview Cards */}
      <div className="mb-12 grid gap-y-10 gap-x-6 md:grid-cols-2 xl:grid-cols-4">
        {overviewCards.map(({ icon, title, value, footer, color }) => (
          <StatisticsCard
            key={title}
            color={color}
            title={title}
            value={value}
            icon={React.createElement(icon, {
              className: "w-6 h-6 text-white",
            })}
            footer={
              <Typography className="font-normal text-blue-gray-600">
                <strong className={footer.color}>{footer.value}</strong>
                &nbsp;{footer.label}
              </Typography>
            }
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <Typography variant="h5" color="blue-gray" className="mb-4">
          Quick Actions
        </Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map(({ title, description, icon, color, link }) => {
            const gradientClasses = {
              blue: "bg-gradient-to-br from-blue-500 to-blue-700",
              green: "bg-gradient-to-br from-green-500 to-green-700",
            };
            
            return (
            <Card key={title} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <CardBody className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${gradientClasses[color] || gradientClasses.blue}`}>
                    {React.createElement(icon, {
                      className: "w-6 h-6 text-white",
                    })}
                  </div>
                  <div className="flex-1">
                    <Typography variant="h6" color="blue-gray" className="mb-1">
                      {title}
                    </Typography>
                    <Typography variant="small" className="text-blue-gray-600 mb-4">
                      {description}
              </Typography>
                    <Link to={link}>
                      <Button
                        variant="gradient"
                        color={color}
                        size="sm"
                        className="flex items-center gap-2"
                      >
                        Get Started
                        <ArrowRightIcon className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardBody>
            </Card>
            );
          })}
        </div>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Recent Activity Feed */}
        <Card className="xl:col-span-2 border border-blue-gray-100 shadow-sm">
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="m-0 p-6"
          >
            <Typography variant="h6" color="blue-gray" className="mb-2">
              Recent Activity
              </Typography>
              <Typography
                variant="small"
              className="font-normal text-blue-gray-600"
              >
              Latest updates on your shipments and orders
              </Typography>
          </CardHeader>
          <CardBody className="pt-0 px-6 pb-6">
            <div className="space-y-4">
              {recentActivity.map((activity, key) => {
                const iconColor =
                  activity.status === "success"
                    ? "text-green-500"
                    : activity.status === "pending"
                    ? "text-orange-500"
                    : activity.status === "active"
                    ? "text-blue-500"
                    : "text-red-500";

                const bgColor =
                  activity.status === "success"
                    ? "bg-green-50"
                    : activity.status === "pending"
                    ? "bg-orange-50"
                    : activity.status === "active"
                    ? "bg-blue-50"
                    : "bg-red-50";

                    return (
                  <div
                    key={activity.id}
                    className={`flex items-start gap-4 pb-4 ${
                      key !== recentActivity.length - 1
                        ? "border-b border-blue-gray-50"
                        : ""
                    }`}
                  >
                    <div className={`p-2 rounded-full ${bgColor}`}>
                      {React.createElement(activity.icon, {
                        className: `w-5 h-5 ${iconColor}`,
                      })}
                    </div>
                    <div className="flex-1">
                            <Typography
                              variant="small"
                              color="blue-gray"
                        className="font-semibold mb-1"
                            >
                        {activity.action}
                            </Typography>
                          <Typography
                            variant="small"
                        className="text-blue-gray-600 mb-1"
                          >
                        {activity.details}
                          </Typography>
                            <Typography
                              variant="small"
                        className="text-blue-gray-400"
                            >
                        {activity.time}
                            </Typography>
                    </div>
                          </div>
                    );
              })}
            </div>
          </CardBody>
        </Card>

        {/* Navigation to Main Features */}
        <Card className="border border-blue-gray-100 shadow-sm">
          <CardHeader
            floated={false}
            shadow={false}
            color="transparent"
            className="m-0 p-6"
          >
            <Typography variant="h6" color="blue-gray" className="mb-2">
              Main Features
            </Typography>
            <Typography
              variant="small"
              className="font-normal text-blue-gray-600"
            >
              Access key features quickly
            </Typography>
          </CardHeader>
          <CardBody className="pt-0 px-6 pb-6">
            <div className="space-y-3">
              {mainFeatures.map((feature) => (
                <Link
                  key={feature.title}
                  to={feature.link}
                  className="block"
                >
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-gray-50 transition-colors cursor-pointer">
                    <div className="p-2 rounded-lg bg-blue-gray-100">
                      {React.createElement(feature.icon, {
                        className: "w-5 h-5 text-blue-gray-700",
                    })}
                  </div>
                    <div className="flex-1">
                    <Typography
                      variant="small"
                      color="blue-gray"
                        className="font-semibold"
                    >
                        {feature.title}
                    </Typography>
                    <Typography
                      variant="small"
                        className="text-blue-gray-500"
                    >
                        {feature.description}
                    </Typography>
                    </div>
                    <ArrowRightIcon className="w-4 h-4 text-blue-gray-400" />
                  </div>
                </Link>
              ))}
                </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export default Home;
