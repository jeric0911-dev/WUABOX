import React, { useState } from "react";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Button,
  Badge,
} from "@material-tailwind/react";
import {
  CheckCircleIcon,
  ClockIcon,
  TruckIcon,
  MapPinIcon,
  CalendarIcon,
} from "@heroicons/react/24/solid";
import { CheckCircleIcon as CheckCircleOutlineIcon } from "@heroicons/react/24/outline";

export function Tracking() {
  const [selectedShipment, setSelectedShipment] = useState(1);

  // Mock shipment data
  const shipments = [
    {
      id: 1,
      trackingNumber: "WUA123456789",
      status: "in_transit",
      currentLocation: "New York, US",
      origin: "Los Angeles, US",
      destination: "London, UK",
      estimatedDelivery: "2024-01-20",
      carrier: "Fast Express Delivery",
    },
    {
      id: 2,
      trackingNumber: "WUA987654321",
      status: "out_for_delivery",
      currentLocation: "Paris, FR",
      origin: "Berlin, DE",
      destination: "Madrid, ES",
      estimatedDelivery: "2024-01-18",
      carrier: "Global Logistics Co",
    },
  ];

  const selectedShipmentData = shipments.find((s) => s.id === selectedShipment) || shipments[0];

  // Status timeline data
  const statusTimeline = [
    {
      status: "order_placed",
      title: "Order Placed",
      description: "Your shipment order has been placed",
      date: "2024-01-15 10:30 AM",
      completed: true,
    },
    {
      status: "confirmed",
      title: "Order Confirmed",
      description: "Carrier has confirmed your shipment",
      date: "2024-01-15 11:45 AM",
      completed: true,
    },
    {
      status: "picked_up",
      title: "Picked Up",
      description: "Package has been picked up from origin",
      date: "2024-01-16 09:00 AM",
      completed: true,
    },
    {
      status: "in_transit",
      title: "In Transit",
      description: `Currently in ${selectedShipmentData.currentLocation}`,
      date: "2024-01-17 02:30 PM",
      completed: selectedShipmentData.status === "in_transit" || selectedShipmentData.status === "out_for_delivery" || selectedShipmentData.status === "delivered",
      active: selectedShipmentData.status === "in_transit",
    },
    {
      status: "out_for_delivery",
      title: "Out for Delivery",
      description: "Package is out for delivery",
      date: selectedShipmentData.status === "out_for_delivery" ? "2024-01-18 08:00 AM" : null,
      completed: selectedShipmentData.status === "out_for_delivery" || selectedShipmentData.status === "delivered",
      active: selectedShipmentData.status === "out_for_delivery",
    },
    {
      status: "delivered",
      title: "Delivered",
      description: "Package has been delivered",
      date: selectedShipmentData.status === "delivered" ? "2024-01-18 03:45 PM" : null,
      completed: selectedShipmentData.status === "delivered",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "green";
      case "out_for_delivery":
        return "blue";
      case "in_transit":
        return "orange";
      default:
        return "gray";
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      delivered: "green",
      out_for_delivery: "blue",
      in_transit: "orange",
      confirmed: "blue-gray",
    };
    const labels = {
      delivered: "Delivered",
      out_for_delivery: "Out for Delivery",
      in_transit: "In Transit",
      confirmed: "Confirmed",
    };
    return { color: colors[status] || "gray", label: labels[status] || status };
  };

  const statusBadge = getStatusBadge(selectedShipmentData.status);

  return (
    <div className="mt-12">
      <Typography variant="h4" color="blue-gray" className="mb-8">
        Track Shipment
      </Typography>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Shipment Selector */}
        <Card className="border border-blue-gray-100 shadow-sm">
          <CardHeader className="bg-blue-gray-50 p-4">
            <Typography variant="h6" color="blue-gray">
              Your Shipments
            </Typography>
          </CardHeader>
          <CardBody className="p-4">
            <div className="space-y-2">
              {shipments.map((shipment) => (
                <div
                  key={shipment.id}
                  onClick={() => setSelectedShipment(shipment.id)}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    selectedShipment === shipment.id
                      ? "bg-blue-50 border-2 border-blue-500"
                      : "border border-blue-gray-200 hover:bg-blue-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <Typography variant="small" className="font-semibold text-blue-gray-900">
                      {shipment.trackingNumber}
                    </Typography>
                    <Badge color={getStatusColor(shipment.status)}>
                      {getStatusBadge(shipment.status).label}
                    </Badge>
                  </div>
                  <Typography variant="small" className="text-blue-gray-600">
                    {shipment.origin} → {shipment.destination}
                  </Typography>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Current Status & Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <div className="flex items-center justify-between">
                <Typography variant="h6" color="blue-gray">
                  Tracking: {selectedShipmentData.trackingNumber}
                </Typography>
                <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
              </div>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Current Location
                  </Typography>
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="w-5 h-5 text-blue-500" />
                    <Typography variant="h6" className="text-blue-gray-900">
                      {selectedShipmentData.currentLocation}
                    </Typography>
                  </div>
                </div>
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Estimated Delivery
                  </Typography>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-green-500" />
                    <Typography variant="h6" className="text-blue-gray-900">
                      {new Date(selectedShipmentData.estimatedDelivery).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Typography>
                  </div>
                </div>
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Carrier
                  </Typography>
                  <Typography variant="paragraph" className="text-blue-gray-700">
                    {selectedShipmentData.carrier}
                  </Typography>
                </div>
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Route
                  </Typography>
                  <Typography variant="paragraph" className="text-blue-gray-700">
                    {selectedShipmentData.origin} → {selectedShipmentData.destination}
                  </Typography>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Map View Placeholder */}
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Map View
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <div className="w-full h-64 bg-blue-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPinIcon className="w-16 h-16 text-blue-gray-400 mx-auto mb-4" />
                  <Typography variant="small" className="text-blue-gray-500">
                    Map view will be displayed here
                  </Typography>
                  <Typography variant="small" className="text-blue-gray-400">
                    (Integrate with Google Maps or similar service)
                  </Typography>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Status Timeline */}
      <Card className="border border-blue-gray-100 shadow-sm">
        <CardHeader className="bg-blue-gray-50 p-4">
          <Typography variant="h6" color="blue-gray">
            Shipment Status Timeline
          </Typography>
        </CardHeader>
        <CardBody className="p-6">
          <div className="space-y-4">
            {statusTimeline.map((item, index) => {
              const isLast = index === statusTimeline.length - 1;
              const Icon = item.completed ? CheckCircleIcon : ClockIcon;

              return (
                <div key={item.status} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        item.completed
                          ? "bg-green-500 text-white"
                          : item.active
                          ? "bg-blue-500 text-white"
                          : "bg-blue-gray-200 text-blue-gray-400"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {!isLast && (
                      <div
                        className={`w-0.5 h-full min-h-[60px] ${
                          item.completed ? "bg-green-500" : "bg-blue-gray-200"
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between mb-1">
                      <Typography variant="h6" color="blue-gray">
                        {item.title}
                      </Typography>
                      {item.date && (
                        <Typography variant="small" className="text-blue-gray-500">
                          {item.date}
                        </Typography>
                      )}
                    </div>
                    <Typography variant="small" className="text-blue-gray-600">
                      {item.description}
                    </Typography>
                  </div>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

export default Tracking;

