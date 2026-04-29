import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Badge,
  Tabs,
  TabsHeader,
  TabsBody,
  Tab,
  TabPanel,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  TruckIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  CalendarIcon,
  FunnelIcon,
} from "@heroicons/react/24/solid";

export function Shipments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("active");
  const [statusFilter, setStatusFilter] = useState("all");

  // Mock shipment data
  const allShipments = [
    {
      id: 1,
      trackingNumber: "WUA123456789",
      status: "in_transit",
      origin: "Los Angeles, US",
      destination: "London, UK",
      estimatedDelivery: "2024-01-20",
      carrier: "Fast Express Delivery",
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      trackingNumber: "WUA987654321",
      status: "out_for_delivery",
      origin: "Berlin, DE",
      destination: "Madrid, ES",
      estimatedDelivery: "2024-01-18",
      carrier: "Global Logistics Co",
      createdAt: "2024-01-14",
    },
    {
      id: 3,
      trackingNumber: "WUA456789123",
      status: "delivered",
      origin: "New York, US",
      destination: "Toronto, CA",
      deliveredDate: "2024-01-10",
      carrier: "Premium Shipping Services",
      createdAt: "2024-01-05",
    },
    {
      id: 4,
      trackingNumber: "WUA789123456",
      status: "delivered",
      origin: "Paris, FR",
      destination: "Rome, IT",
      deliveredDate: "2024-01-08",
      carrier: "Worldwide Express",
      createdAt: "2024-01-03",
    },
    {
      id: 5,
      trackingNumber: "WUA321654987",
      status: "in_transit",
      origin: "Sydney, AU",
      destination: "Singapore, SG",
      estimatedDelivery: "2024-01-22",
      carrier: "Quick Ship International",
      createdAt: "2024-01-16",
    },
  ];

  const getStatusBadge = (status) => {
    const configs = {
      delivered: { color: "green", label: "Delivered", icon: CheckCircleIcon },
      out_for_delivery: { color: "blue", label: "Out for Delivery", icon: TruckIcon },
      in_transit: { color: "orange", label: "In Transit", icon: ClockIcon },
      confirmed: { color: "blue-gray", label: "Confirmed", icon: ClockIcon },
    };
    return configs[status] || { color: "gray", label: status, icon: ClockIcon };
  };

  const activeShipments = allShipments.filter(
    (s) => s.status !== "delivered"
  );
  const completedShipments = allShipments.filter(
    (s) => s.status === "delivered"
  );

  const getFilteredShipments = (shipments) => {
    let filtered = shipments.filter(
      (shipment) =>
        shipment.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shipment.carrier.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (statusFilter !== "all") {
      filtered = filtered.filter((s) => s.status === statusFilter);
    }

    return filtered;
  };

  const activeFiltered = getFilteredShipments(activeShipments);
  const completedFiltered = getFilteredShipments(completedShipments);

  const renderShipmentCard = (shipment) => {
    const statusBadge = getStatusBadge(shipment.status);
    const StatusIcon = statusBadge.icon;

    return (
      <Card key={shipment.id} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <CardBody className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <Typography variant="h6" color="blue-gray" className="mb-1">
                {shipment.trackingNumber}
              </Typography>
              <Typography variant="small" className="text-blue-gray-600">
                {shipment.carrier}
              </Typography>
            </div>
            <Badge color={statusBadge.color} className="flex items-center gap-1">
              <StatusIcon className="w-3 h-3" />
              {statusBadge.label}
            </Badge>
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-4 h-4 text-blue-gray-400" />
              <Typography variant="small" className="text-blue-gray-700">
                <span className="font-semibold">From:</span> {shipment.origin}
              </Typography>
            </div>
            <div className="flex items-center gap-2">
              <MapPinIcon className="w-4 h-4 text-green-500" />
              <Typography variant="small" className="text-blue-gray-700">
                <span className="font-semibold">To:</span> {shipment.destination}
              </Typography>
            </div>
            <div className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-blue-gray-400" />
              <Typography variant="small" className="text-blue-gray-700">
                {shipment.status === "delivered" ? (
                  <>
                    <span className="font-semibold">Delivered:</span>{" "}
                    {new Date(shipment.deliveredDate).toLocaleDateString()}
                  </>
                ) : (
                  <>
                    <span className="font-semibold">Est. Delivery:</span>{" "}
                    {new Date(shipment.estimatedDelivery).toLocaleDateString()}
                  </>
                )}
              </Typography>
            </div>
          </div>

          <div className="flex gap-2">
            <Link to={`/dashboard/tracking?shipment=${shipment.id}`} className="flex-1">
              <Button variant="gradient" size="sm" fullWidth>
                Track Shipment
              </Button>
            </Link>
            {shipment.status === "delivered" && (
              <Button variant="outlined" size="sm">
                View Details
              </Button>
            )}
          </div>
        </CardBody>
      </Card>
    );
  };

  return (
    <div className="mt-12">
      <div className="mb-6">
        <Typography variant="h4" color="blue-gray" className="mb-2">
          My Shipments
        </Typography>
        <Typography variant="small" className="text-blue-gray-600">
          Manage and track all your shipments
        </Typography>
      </div>

      {/* Search and Filter */}
      <Card className="border border-blue-gray-100 shadow-sm mb-6">
        <CardBody className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search by tracking number, origin, destination, or carrier..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                className="!border-blue-gray-200 focus:!border-blue-500"
                labelProps={{
                  className: "before:content-none after:content-none",
                }}
              />
            </div>
            <div className="w-full md:w-64">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-blue-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="all">All Status</option>
                <option value="in_transit">In Transit</option>
                <option value="out_for_delivery">Out for Delivery</option>
                <option value="delivered">Delivered</option>
                <option value="confirmed">Confirmed</option>
              </select>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Tabs for Active/Completed */}
      <Tabs value={activeTab} className="w-full">
        <TabsHeader className="bg-transparent border-b border-blue-gray-200">
          <Tab
            value="active"
            onClick={() => setActiveTab("active")}
            className="flex items-center gap-2"
          >
            <ClockIcon className="w-5 h-5" />
            Active Shipments ({activeFiltered.length})
          </Tab>
          <Tab
            value="completed"
            onClick={() => setActiveTab("completed")}
            className="flex items-center gap-2"
          >
            <CheckCircleIcon className="w-5 h-5" />
            Completed ({completedFiltered.length})
          </Tab>
        </TabsHeader>
        <TabsBody>
          <TabPanel value="active">
            {activeFiltered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {activeFiltered.map(renderShipmentCard)}
              </div>
            ) : (
              <Card className="border border-blue-gray-100 mt-6">
                <CardBody className="p-12 text-center">
                  <TruckIcon className="w-16 h-16 text-blue-gray-300 mx-auto mb-4" />
                  <Typography variant="h6" className="text-blue-gray-500 mb-2">
                    No active shipments found
                  </Typography>
                  <Typography variant="small" className="text-blue-gray-400">
                    {searchTerm || statusFilter !== "all"
                      ? "Try adjusting your search or filters"
                      : "You don't have any active shipments at the moment"}
                  </Typography>
                </CardBody>
              </Card>
            )}
          </TabPanel>
          <TabPanel value="completed">
            {completedFiltered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {completedFiltered.map(renderShipmentCard)}
              </div>
            ) : (
              <Card className="border border-blue-gray-100 mt-6">
                <CardBody className="p-12 text-center">
                  <CheckCircleIcon className="w-16 h-16 text-blue-gray-300 mx-auto mb-4" />
                  <Typography variant="h6" className="text-blue-gray-500 mb-2">
                    No completed shipments found
                  </Typography>
                  <Typography variant="small" className="text-blue-gray-400">
                    {searchTerm || statusFilter !== "all"
                      ? "Try adjusting your search or filters"
                      : "You don't have any completed shipments yet"}
                  </Typography>
                </CardBody>
              </Card>
            )}
          </TabPanel>
        </TabsBody>
      </Tabs>
    </div>
  );
}

export default Shipments;

