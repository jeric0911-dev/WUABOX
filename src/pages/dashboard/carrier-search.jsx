import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Select,
  Option,
} from "@material-tailwind/react";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  Squares2X2Icon,
  ListBulletIcon,
  StarIcon,
  TruckIcon,
} from "@heroicons/react/24/solid";
import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";

export function CarrierSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  const [filters, setFilters] = useState({
    destination: "",
    deliveryType: "",
    minPrice: "",
    maxPrice: "",
  });

  // Mock carrier data
  const carriers = [
    {
      id: 1,
      name: "Fast Express Delivery",
      rating: 4.8,
      reviews: 234,
      price: "$25 - $50",
      deliveryTypes: ["Express", "Standard"],
      destinations: ["US", "UK", "CA", "AU"],
      image: "/img/logo-spotify.svg",
      description: "Reliable international shipping with fast delivery times",
    },
    {
      id: 2,
      name: "Global Logistics Co",
      rating: 4.6,
      reviews: 189,
      price: "$30 - $60",
      deliveryTypes: ["Standard", "Economy"],
      destinations: ["US", "FR", "DE", "IT", "ES"],
      image: "/img/logo-atlassian.svg",
      description: "Affordable shipping solutions for all your needs",
    },
    {
      id: 3,
      name: "Premium Shipping Services",
      rating: 4.9,
      reviews: 456,
      price: "$40 - $80",
      deliveryTypes: ["Express", "Premium"],
      destinations: ["US", "UK", "JP", "SG", "AU"],
      image: "/img/logo-slack.svg",
      description: "Premium service with guaranteed delivery times",
    },
    {
      id: 4,
      name: "Economy Shipping Solutions",
      rating: 4.3,
      reviews: 123,
      price: "$15 - $35",
      deliveryTypes: ["Economy", "Standard"],
      destinations: ["US", "CA", "MX"],
      image: "/img/logo-jira.svg",
      description: "Budget-friendly shipping options",
    },
    {
      id: 5,
      name: "Worldwide Express",
      rating: 4.7,
      reviews: 312,
      price: "$35 - $70",
      deliveryTypes: ["Express", "Standard", "Economy"],
      destinations: ["US", "UK", "FR", "DE", "IT", "ES", "NL"],
      image: "/img/logo-invision.svg",
      description: "Comprehensive shipping network worldwide",
    },
    {
      id: 6,
      name: "Quick Ship International",
      rating: 4.5,
      reviews: 178,
      price: "$28 - $55",
      deliveryTypes: ["Express", "Standard"],
      destinations: ["US", "UK", "AU", "NZ"],
      image: "/img/logo-xd.svg",
      description: "Fast and reliable international delivery",
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current opacity-50" />
        );
      } else {
        stars.push(
          <StarOutlineIcon key={i} className="w-4 h-4 text-gray-300" />
        );
      }
    }
    return stars;
  };

  const filteredCarriers = carriers.filter((carrier) => {
    const matchesSearch = carrier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      carrier.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDestination = !filters.destination || carrier.destinations.includes(filters.destination);
    const matchesDeliveryType = !filters.deliveryType || carrier.deliveryTypes.includes(filters.deliveryType);
    
    return matchesSearch && matchesDestination && matchesDeliveryType;
  });

  return (
    <div className="mt-12">
      <div className="mb-6">
        <Typography variant="h4" color="blue-gray" className="mb-2">
          Carrier Marketplace
        </Typography>
        <Typography variant="small" className="text-blue-gray-600">
          Find the perfect carrier for your shipping needs
        </Typography>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Sidebar */}
        <div className="lg:col-span-1">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <div className="flex items-center gap-2">
                <FunnelIcon className="w-5 h-5 text-blue-gray-700" />
                <Typography variant="h6" color="blue-gray">
                  Filters
                </Typography>
              </div>
            </CardHeader>
            <CardBody className="p-4 space-y-4">
              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Destination
                </Typography>
                <select
                  value={filters.destination}
                  onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                  className="w-full px-3 py-2 border border-blue-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="">All Destinations</option>
                  <option value="US">United States</option>
                  <option value="UK">United Kingdom</option>
                  <option value="CA">Canada</option>
                  <option value="AU">Australia</option>
                  <option value="FR">France</option>
                  <option value="DE">Germany</option>
                  <option value="IT">Italy</option>
                  <option value="ES">Spain</option>
                  <option value="JP">Japan</option>
                  <option value="SG">Singapore</option>
                </select>
              </div>

              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Delivery Type
                </Typography>
                <select
                  value={filters.deliveryType}
                  onChange={(e) => setFilters({ ...filters, deliveryType: e.target.value })}
                  className="w-full px-3 py-2 border border-blue-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                >
                  <option value="">All Types</option>
                  <option value="Express">Express</option>
                  <option value="Standard">Standard</option>
                  <option value="Economy">Economy</option>
                  <option value="Premium">Premium</option>
                </select>
              </div>

              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Price Range
                </Typography>
                <div className="grid gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                  />
                </div>
              </div>

              <Button
                variant="outlined"
                size="sm"
                fullWidth
                onClick={() => setFilters({ destination: "", deliveryType: "", minPrice: "", maxPrice: "" })}
              >
                Clear Filters
              </Button>
            </CardBody>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          {/* Search Bar and View Toggle */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="w-full sm:flex-1">
              <Input
                type="text"
                placeholder="Search carriers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                className="!border-blue-gray-200 focus:!border-blue-500"
                labelProps={{
                  className: "before:content-none after:content-none",
                }}
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "grid" ? "gradient" : "outlined"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Squares2X2Icon className="w-5 h-5" />
              </Button>
              <Button
                variant={viewMode === "list" ? "gradient" : "outlined"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <ListBulletIcon className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <Typography variant="small" className="text-blue-gray-600 mb-4">
            {filteredCarriers.length} carrier{filteredCarriers.length !== 1 ? "s" : ""} found
          </Typography>

          {/* Carrier Grid/List View */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCarriers.map((carrier) => (
                <Card key={carrier.id} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <CardBody className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 bg-blue-gray-100 rounded-lg flex items-center justify-center">
                        <TruckIcon className="w-8 h-8 text-blue-gray-600" />
                      </div>
                      <div className="flex-1">
                        <Typography variant="h6" color="blue-gray" className="mb-1">
                          {carrier.name}
                        </Typography>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            {renderStars(carrier.rating)}
                          </div>
                          <Typography variant="small" className="text-blue-gray-600">
                            {carrier.rating} ({carrier.reviews} reviews)
                          </Typography>
                        </div>
                        <Typography variant="h6" className="text-green-600 font-bold">
                          {carrier.price}
                        </Typography>
                      </div>
                    </div>
                    <Typography variant="small" className="text-blue-gray-600 mb-4">
                      {carrier.description}
                    </Typography>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {carrier.deliveryTypes.map((type) => (
                        <span
                          key={type}
                          className="px-2 py-1 bg-blue-gray-50 text-blue-gray-700 rounded text-xs font-medium"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                    <Link to={`/dashboard/carrier-detail/${carrier.id}`}>
                      <Button variant="gradient" size="sm" fullWidth >
                        View Details
                      </Button>
                    </Link>
                  </CardBody>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCarriers.map((carrier) => (
                <Card key={carrier.id} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <CardBody className="p-6">
                    <div className="flex items-start gap-6">
                      <div className="w-20 h-20 bg-blue-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <TruckIcon className="w-10 h-10 text-blue-gray-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <Typography variant="h6" color="blue-gray" className="mb-1">
                              {carrier.name}
                            </Typography>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center">
                                {renderStars(carrier.rating)}
                              </div>
                              <Typography variant="small" className="text-blue-gray-600">
                                {carrier.rating} ({carrier.reviews} reviews)
                              </Typography>
                            </div>
                          </div>
                          <Typography variant="h6" className="text-green-600 font-bold">
                            {carrier.price}
                          </Typography>
                        </div>
                        <Typography variant="small" className="text-blue-gray-600 mb-3">
                          {carrier.description}
                        </Typography>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {carrier.deliveryTypes.map((type) => (
                            <span
                              key={type}
                              className="px-2 py-1 bg-blue-gray-50 text-blue-gray-700 rounded text-xs font-medium"
                            >
                              {type}
                            </span>
                          ))}
                        </div>
                        <Link to={`/dashboard/carrier-detail/${carrier.id}`}>
                          <Button variant="gradient" size="sm">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          )}

          {filteredCarriers.length === 0 && (
            <Card className="border border-blue-gray-100">
              <CardBody className="p-12 text-center">
                <Typography variant="h6" className="text-blue-gray-500 mb-2">
                  No carriers found
                </Typography>
                <Typography variant="small" className="text-blue-gray-400">
                  Try adjusting your search or filters
                </Typography>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default CarrierSearch;

