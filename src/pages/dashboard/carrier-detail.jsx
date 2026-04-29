import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Button,
  Avatar,
} from "@material-tailwind/react";
import {
  StarIcon,
  TruckIcon,
  MapPinIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
} from "@heroicons/react/24/solid";
import { StarIcon as StarOutlineIcon } from "@heroicons/react/24/outline";

export function CarrierDetail() {
  const { id } = useParams();

  // Mock carrier data - in real app, fetch by ID
  const carrier = {
    id: parseInt(id) || 1,
    name: "Fast Express Delivery",
    rating: 4.8,
    reviews: 234,
    price: "$25 - $50",
    deliveryTypes: ["Express", "Standard"],
    destinations: [
      { code: "US", name: "United States" },
      { code: "UK", name: "United Kingdom" },
      { code: "CA", name: "Canada" },
      { code: "AU", name: "Australia" },
    ],
    description: "Reliable international shipping with fast delivery times. We specialize in express and standard delivery services with a proven track record of on-time deliveries.",
    features: [
      "Real-time tracking",
      "Insurance included",
      "24/7 customer support",
      "Express delivery available",
      "Package protection",
    ],
    reviewsList: [
      {
        id: 1,
        user: "John Doe",
        rating: 5,
        comment: "Excellent service! Package arrived on time and in perfect condition.",
        date: "2 weeks ago",
      },
      {
        id: 2,
        user: "Jane Smith",
        rating: 4,
        comment: "Good carrier, reliable delivery. Would use again.",
        date: "1 month ago",
      },
      {
        id: 3,
        user: "Mike Johnson",
        rating: 5,
        comment: "Fast and professional. Highly recommended!",
        date: "1 month ago",
      },
    ],
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      if (i < Math.floor(rating)) {
        stars.push(
          <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
        );
      } else {
        stars.push(
          <StarOutlineIcon key={i} className="w-5 h-5 text-gray-300" />
        );
      }
    }
    return stars;
  };

  const getFlagUrl = (code) => {
    return `https://flagcdn.com/w20/${code.toLowerCase()}.png`;
  };

  return (
    <div className="mt-12">
      <Link to="/dashboard/carrier-search">
        <Button variant="text" className="mb-4 flex items-center gap-2">
          <ArrowLeftIcon className="w-4 h-4" />
          Back to Search
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Carrier Header */}
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardBody className="p-6">
              <div className="flex items-start gap-6 mb-6">
                <div className="w-24 h-24 bg-blue-gray-100 rounded-lg flex items-center justify-center">
                  <TruckIcon className="w-12 h-12 text-blue-gray-600" />
                </div>
                <div className="flex-1">
                  <Typography variant="h4" color="blue-gray" className="mb-2">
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
                  <Typography variant="h5" className="text-green-600 font-bold">
                    {carrier.price}
                  </Typography>
                </div>
              </div>
              <Typography variant="paragraph" className="text-blue-gray-700">
                {carrier.description}
              </Typography>
            </CardBody>
          </Card>

          {/* Supported Destinations */}
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Supported Destinations
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {carrier.destinations.map((dest) => (
                  <div
                    key={dest.code}
                    className="flex items-center gap-2 p-3 bg-blue-gray-50 rounded-lg"
                  >
                    <img
                      src={getFlagUrl(dest.code)}
                      alt={`${dest.name} flag`}
                      className="w-6 h-4 object-cover rounded-sm border border-blue-gray-200"
                    />
                    <Typography variant="small" className="font-medium text-blue-gray-700">
                      {dest.name}
                    </Typography>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Features */}
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Features & Services
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {carrier.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    <Typography variant="small" className="text-blue-gray-700">
                      {feature}
                    </Typography>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>

          {/* Reviews Section */}
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Reviews & Ratings
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <div className="space-y-4">
                {carrier.reviewsList.map((review) => (
                  <div
                    key={review.id}
                    className="pb-4 border-b border-blue-gray-50 last:border-0"
                  >
                    <div className="flex items-start gap-4">
                      <Avatar
                        src={`https://ui-avatars.com/api/?name=${review.user}&background=random`}
                        alt={review.user}
                        size="sm"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <Typography variant="small" className="font-semibold text-blue-gray-900">
                            {review.user}
                          </Typography>
                          <Typography variant="small" className="text-blue-gray-400">
                            {review.date}
                          </Typography>
                        </div>
                        <div className="flex items-center gap-1 mb-2">
                          {renderStars(review.rating)}
                        </div>
                        <Typography variant="small" className="text-blue-gray-600">
                          {review.comment}
                        </Typography>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Sidebar - Select Carrier */}
        <div className="lg:col-span-1">
          <Card className="border border-blue-gray-100 shadow-sm sticky top-4">
            <CardBody className="p-6">
              <Typography variant="h6" color="blue-gray" className="mb-4">
                Pricing
              </Typography>
              <div className="mb-6">
                <Typography variant="h4" className="text-green-600 font-bold mb-2">
                  {carrier.price}
                </Typography>
                <Typography variant="small" className="text-blue-gray-600">
                  Price varies based on package size and destination
                </Typography>
              </div>

              <div className="mb-6">
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Delivery Types Available
                </Typography>
                <div className="space-y-2">
                  {carrier.deliveryTypes.map((type) => (
                    <div
                      key={type}
                      className="flex items-center gap-2 p-2 bg-blue-gray-50 rounded"
                    >
                      <CheckCircleIcon className="w-4 h-4 text-green-500" />
                      <Typography variant="small" className="text-blue-gray-700">
                        {type}
                      </Typography>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="gradient"
                size="lg"
                fullWidth
                className="mb-4"
              >
                Select Carrier
              </Button>

              <Typography variant="small" className="text-center text-blue-gray-500">
                By selecting, you agree to our terms and conditions
              </Typography>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default CarrierDetail;

