import React, { useState } from "react";
import {
  Typography,
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Badge,
  Alert,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";

export function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  // Mock data - replace with actual API call
  const requests = [
    {
      id: 1,
      from: { code: "US", name: "United States" },
      to: { code: "GB", name: "United Kingdom" },
      packageType: "Express",
      weight: "2.5 kg",
      description: "Electronics package",
      price: 125.50,
      customerName: "John Doe",
      customerEmail: "john@example.com",
      address: "123 Main St, New York, NY",
      timestamp: "2024-01-15T10:30:00Z",
      status: "pending",
    },
    {
      id: 2,
      from: { code: "CA", name: "Canada" },
      to: { code: "FR", name: "France" },
      packageType: "Standard",
      weight: "5.0 kg",
      description: "Documents and small items",
      price: 89.75,
      customerName: "Jane Smith",
      customerEmail: "jane@example.com",
      address: "456 Oak Ave, Toronto, ON",
      timestamp: "2024-01-15T11:15:00Z",
      status: "pending",
    },
    {
      id: 3,
      from: { code: "DE", name: "Germany" },
      to: { code: "JP", name: "Japan" },
      packageType: "Economy",
      weight: "10.0 kg",
      description: "Clothing and accessories",
      price: 245.00,
      customerName: "Mike Johnson",
      customerEmail: "mike@example.com",
      address: "789 Pine Rd, Berlin, Germany",
      timestamp: "2024-01-15T09:45:00Z",
      status: "pending",
    },
  ];

  const getFlagUrl = (code) => {
    return `https://flagcdn.com/w20/${code.toLowerCase()}.png`;
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const handleSelectRequest = (requestId) => {
    // TODO: Implement contractor selection logic
    setAlertMessage(`Request #${requestId} selected! This will notify the customer.`);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
  };

  const filteredRequests = requests.filter((request) =>
    request.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.from.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.to.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-blue-gray-50/50 py-8">
      {/* Alert Notification */}
      <div className="fixed top-4 right-4 z-[60] max-w-md">
        <Alert
          open={showAlert}
          color="green"
          icon={<CheckCircleIcon strokeWidth={2} className="h-6 w-6" />}
          onClose={() => setShowAlert(false)}
          animate={{
            mount: { y: 0 },
            unmount: { y: -100 },
          }}
        >
          {alertMessage}
        </Alert>
      </div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-blue-gray-900 mb-2">
            Marketplace
          </Typography>
          <Typography variant="lead" className="text-lg text-blue-gray-600">
            Browse available delivery requests and select ones that match your route
          </Typography>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search by description, origin, or destination..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={<MagnifyingGlassIcon className="h-5 w-5" />}
            className="!border-blue-gray-200 focus:!border-blue-500"
            labelProps={{
              className: "before:content-none after:content-none",
            }}
          />
        </div>

        {/* Requests Grid */}
        {filteredRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRequests.map((request) => (
              <Card key={request.id} className="border border-blue-gray-200 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-700 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge color="white" className="text-blue-700">
                      {request.status}
                    </Badge>
                    <Typography variant="h6" className="text-white font-bold">
                      ${request.price}
                    </Typography>
                  </div>
                  <div className="flex items-center gap-2 text-white">
                    <div className="flex items-center gap-1">
                      <img
                        src={getFlagUrl(request.from.code)}
                        alt={`${request.from.name} flag`}
                        className="w-5 h-3 object-cover rounded-sm border border-white/30"
                      />
                      <Typography variant="small" className="font-semibold">
                        {request.from.name}
                      </Typography>
                    </div>
                    <span>→</span>
                    <div className="flex items-center gap-1">
                      <img
                        src={getFlagUrl(request.to.code)}
                        alt={`${request.to.name} flag`}
                        className="w-5 h-3 object-cover rounded-sm border border-white/30"
                      />
                      <Typography variant="small" className="font-semibold">
                        {request.to.name}
                      </Typography>
                    </div>
                  </div>
                </CardHeader>
                <CardBody className="p-6">
                  <div className="space-y-4">
                    <div>
                      <Typography variant="small" className="text-blue-gray-500 mb-1">
                        Package Type
                      </Typography>
                      <Typography variant="paragraph" className="font-semibold text-blue-gray-900">
                        {request.packageType}
                      </Typography>
                    </div>

                    <div>
                      <Typography variant="small" className="text-blue-gray-500 mb-1">
                        Description
                      </Typography>
                      <Typography variant="small" className="text-blue-gray-700">
                        {request.description}
                      </Typography>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Typography variant="small" className="text-blue-gray-500 mb-1">
                          Weight
                        </Typography>
                        <Typography variant="small" className="font-semibold text-blue-gray-900">
                          {request.weight}
                        </Typography>
                      </div>
                      <div>
                        <Typography variant="small" className="text-blue-gray-500 mb-1">
                          Customer
                        </Typography>
                        <Typography variant="small" className="font-semibold text-blue-gray-900">
                          {request.customerName}
                        </Typography>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-2 border-t border-blue-gray-100">
                      <MapPinIcon className="h-4 w-4 text-blue-gray-400 mt-0.5" />
                      <Typography variant="small" className="text-blue-gray-600">
                        {request.address}
                      </Typography>
                    </div>

                    <div className="flex items-start gap-2">
                      <ClockIcon className="h-4 w-4 text-blue-gray-400 mt-0.5" />
                      <Typography variant="small" className="text-blue-gray-600">
                        Posted: {formatDate(request.timestamp)}
                      </Typography>
                    </div>

                    <Button
                      variant="gradient"
                      size="sm"
                      fullWidth
                      className="mt-4"
                      onClick={() => handleSelectRequest(request.id)}
                    >
                      Select This Request
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border border-blue-gray-200">
            <CardBody className="p-12 text-center">
              <Typography variant="h6" className="text-blue-gray-500 mb-2">
                No requests found
              </Typography>
              <Typography variant="small" className="text-blue-gray-400">
                {searchTerm ? "Try adjusting your search terms" : "No delivery requests available at the moment"}
              </Typography>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}

export default Marketplace;

