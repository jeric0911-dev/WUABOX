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
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  DocumentTextIcon,
  PrinterIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";

export function LabelHistory() {
  const [searchTerm, setSearchTerm] = useState("");

  // Mock label history data
  const labelHistory = [
    {
      id: 1,
      trackingNumber: "WUA123456789",
      labelNumber: "LAB-001",
      carrier: "Fast Express Delivery",
      origin: "Los Angeles, US",
      destination: "London, UK",
      createdAt: "2024-01-15",
      printedAt: "2024-01-15 10:30 AM",
      status: "printed",
    },
    {
      id: 2,
      trackingNumber: "WUA987654321",
      labelNumber: "LAB-002",
      carrier: "Global Logistics Co",
      origin: "New York, US",
      destination: "Berlin, DE",
      createdAt: "2024-01-16",
      printedAt: "2024-01-16 02:15 PM",
      status: "printed",
    },
    {
      id: 3,
      trackingNumber: "WUA456789123",
      labelNumber: "LAB-003",
      carrier: "Premium Shipping Services",
      origin: "Paris, FR",
      destination: "Madrid, ES",
      createdAt: "2024-01-17",
      printedAt: null,
      status: "generated",
    },
    {
      id: 4,
      trackingNumber: "WUA789123456",
      labelNumber: "LAB-004",
      carrier: "Worldwide Express",
      origin: "Sydney, AU",
      destination: "Singapore, SG",
      createdAt: "2024-01-18",
      printedAt: "2024-01-18 09:45 AM",
      status: "printed",
    },
    {
      id: 5,
      trackingNumber: "WUA321654987",
      labelNumber: "LAB-005",
      carrier: "Quick Ship International",
      origin: "Toronto, CA",
      destination: "Tokyo, JP",
      createdAt: "2024-01-19",
      printedAt: null,
      status: "generated",
    },
  ];

  const filteredLabels = labelHistory.filter(
    (label) =>
      label.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      label.labelNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      label.carrier.toLowerCase().includes(searchTerm.toLowerCase()) ||
      label.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      label.destination.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status) => {
    if (status === "printed") {
      return { color: "green", label: "Printed", icon: CheckCircleIcon };
    }
    return { color: "blue-gray", label: "Generated", icon: DocumentTextIcon };
  };

  const handlePrint = (labelId) => {
    // TODO: Implement print functionality for specific label
    console.log("Print label:", labelId);
  };

  const handleDownload = (labelId) => {
    // TODO: Implement download functionality for specific label
    console.log("Download label:", labelId);
  };

  return (
    <div className="mt-12">
      <div className="mb-6">
        <Typography variant="h4" color="blue-gray" className="mb-2">
          Label History
        </Typography>
        <Typography variant="small" className="text-blue-gray-600">
          View and manage all your generated shipping labels
        </Typography>
      </div>

      {/* Search */}
      <Card className="border border-blue-gray-100 shadow-sm mb-6">
        <CardBody className="p-6">
          <Input
            type="text"
            placeholder="Search by tracking number, label number, carrier, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<MagnifyingGlassIcon className="h-5 w-5" />}
            className="!border-blue-gray-200 focus:!border-blue-500"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </CardBody>
      </Card>

      {/* Labels List */}
      {filteredLabels.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredLabels.map((label) => {
            const statusBadge = getStatusBadge(label.status);
            const StatusIcon = statusBadge.icon;

            return (
              <Card key={label.id} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <CardBody className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 bg-blue-gray-100 rounded-lg flex items-center justify-center">
                          <DocumentTextIcon className="w-6 h-6 text-blue-gray-600" />
                        </div>
                        <div>
                          <Typography variant="h6" color="blue-gray" className="mb-1">
                            {label.labelNumber}
                          </Typography>
                          <Typography variant="small" className="text-blue-gray-600 font-mono">
                            {label.trackingNumber}
                          </Typography>
                        </div>
                        <Badge color={statusBadge.color} className="flex items-center gap-1">
                          <StatusIcon className="w-3 h-3" />
                          {statusBadge.label}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                        <div>
                          <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                            Carrier
                          </Typography>
                          <Typography variant="small" className="text-blue-gray-700">
                            {label.carrier}
                          </Typography>
                        </div>
                        <div>
                          <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                            Route
                          </Typography>
                          <Typography variant="small" className="text-blue-gray-700">
                            {label.origin} → {label.destination}
                          </Typography>
                        </div>
                        <div>
                          <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                            Created
                          </Typography>
                          <Typography variant="small" className="text-blue-gray-700 flex items-center gap-1">
                            <CalendarIcon className="w-3 h-3" />
                            {new Date(label.createdAt).toLocaleDateString()}
                          </Typography>
                          {label.printedAt && (
                            <Typography variant="small" className="text-green-600 flex items-center gap-1 mt-1">
                              <PrinterIcon className="w-3 h-3" />
                              Printed: {label.printedAt}
                            </Typography>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <Link to={`/dashboard/shipping-label?label=${label.id}`}>
                        <Button variant="gradient" size="sm" className="flex items-center gap-2">
                          <DocumentTextIcon className="w-4 h-4" />
                          View Label
                        </Button>
                      </Link>
                      <Button
                        variant="outlined"
                        size="sm"
                        onClick={() => handlePrint(label.id)}
                        className="flex items-center gap-2"
                      >
                        <PrinterIcon className="w-4 h-4" />
                        Print
                      </Button>
                      <Button
                        variant="outlined"
                        size="sm"
                        onClick={() => handleDownload(label.id)}
                        className="flex items-center gap-2"
                      >
                        <ArrowDownTrayIcon className="w-4 h-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border border-blue-gray-100">
          <CardBody className="p-12 text-center">
            <DocumentTextIcon className="w-16 h-16 text-blue-gray-300 mx-auto mb-4" />
            <Typography variant="h6" className="text-blue-gray-500 mb-2">
              No labels found
            </Typography>
            <Typography variant="small" className="text-blue-gray-400">
              {searchTerm
                ? "Try adjusting your search terms"
                : "You haven't generated any shipping labels yet"}
            </Typography>
          </CardBody>
        </Card>
      )}

      {/* Quick Actions */}
      <Card className="border border-blue-gray-100 shadow-sm mt-6">
        <CardHeader className="bg-blue-gray-50 p-4">
          <Typography variant="h6" color="blue-gray">
            Quick Actions
          </Typography>
        </CardHeader>
        <CardBody className="p-6">
          <Link to="/dashboard/shipping-label">
            <Button variant="gradient" className="flex items-center gap-2">
              <DocumentTextIcon className="w-5 h-5" />
              Generate New Label
            </Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}

export default LabelHistory;

