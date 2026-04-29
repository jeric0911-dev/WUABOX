import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Button,
  Card,
  CardBody,
  Input,
  Alert,
} from "@material-tailwind/react";
import {
  ChartBarIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { Navbar, Footer } from "@/widgets/layout";

export function Home() {
  const [sendSearch, setSendSearch] = useState("");
  const [fromSearch, setFromSearch] = useState("");
  const [selectedSend, setSelectedSend] = useState(null);
  const [selectedFrom, setSelectedFrom] = useState(null);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [requestData, setRequestData] = useState({
    packageType: "",
    weight: "",
    description: "",
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [isGuest, setIsGuest] = useState(true);
  const [calculatedPrice, setCalculatedPrice] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("orange"); // orange for warning, green for success

  const getFlagUrl = (code) => {
    return `https://flagcdn.com/w20/${code.toLowerCase()}.png`;
  };

  const countries = [
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "CA", name: "Canada" },
    { code: "AU", name: "Australia" },
    { code: "DE", name: "Germany" },
    { code: "FR", name: "France" },
    { code: "IT", name: "Italy" },
    { code: "ES", name: "Spain" },
    { code: "NL", name: "Netherlands" },
    { code: "BE", name: "Belgium" },
    { code: "CH", name: "Switzerland" },
    { code: "AT", name: "Austria" },
    { code: "SE", name: "Sweden" },
    { code: "NO", name: "Norway" },
    { code: "DK", name: "Denmark" },
    { code: "FI", name: "Finland" },
    { code: "PL", name: "Poland" },
    { code: "CZ", name: "Czech Republic" },
    { code: "IE", name: "Ireland" },
    { code: "PT", name: "Portugal" },
    { code: "GR", name: "Greece" },
    { code: "JP", name: "Japan" },
    { code: "CN", name: "China" },
    { code: "SG", name: "Singapore" },
    { code: "MY", name: "Malaysia" },
    { code: "TH", name: "Thailand" },
    { code: "IN", name: "India" },
    { code: "AE", name: "United Arab Emirates" },
    { code: "SA", name: "Saudi Arabia" },
    { code: "BR", name: "Brazil" },
    { code: "MX", name: "Mexico" },
    { code: "AR", name: "Argentina" },
    { code: "ZA", name: "South Africa" },
    { code: "NZ", name: "New Zealand" },
  ];

  const filteredSendCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(sendSearch.toLowerCase())
  );

  const filteredFromCountries = countries.filter((country) =>
    country.name.toLowerCase().includes(fromSearch.toLowerCase())
  );

  // Calculate price based on selected countries and package details
  const calculatePrice = (fromCountry, toCountry, weight, packageType) => {
    if (!fromCountry || !toCountry || !weight) return null;
    
    // Base price calculation (simplified - replace with actual pricing logic)
    const basePrice = 50;
    const weightMultiplier = parseFloat(weight) || 0;
    const typeMultiplier = packageType === "express" ? 1.5 : packageType === "standard" ? 1.0 : 0.8;
    const distanceMultiplier = fromCountry.code !== toCountry.code ? 1.2 : 1.0;
    
    const totalPrice = (basePrice + (weightMultiplier * 10)) * typeMultiplier * distanceMultiplier;
    return Math.round(totalPrice * 100) / 100;
  };

  // Handle country selection
  const handleSendSelect = (country) => {
    setSelectedSend(country);
    if (selectedFrom) {
      setShowRequestForm(true);
      const price = calculatePrice(selectedFrom, country, requestData.weight, requestData.packageType);
      setCalculatedPrice(price);
    }
  };

  const handleFromSelect = (country) => {
    setSelectedFrom(country);
    if (selectedSend) {
      setShowRequestForm(true);
      const price = calculatePrice(country, selectedSend, requestData.weight, requestData.packageType);
      setCalculatedPrice(price);
    }
  };

  const handleCloseModal = () => {
    setShowRequestForm(false);
  };

  // Update price when form data changes
  const handleFormChange = (field, value) => {
    setRequestData(prev => ({ ...prev, [field]: value }));
    if (selectedFrom && selectedSend && (field === "weight" || field === "packageType")) {
      const price = calculatePrice(
        selectedFrom,
        selectedSend,
        field === "weight" ? value : requestData.weight,
        field === "packageType" ? value : requestData.packageType
      );
      setCalculatedPrice(price);
    }
  };

  // Submit request
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    if (!selectedFrom || !selectedSend) {
      setAlertMessage("Please select both 'From' and 'Send' countries");
      setAlertType("orange");
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      return;
    }
    
    // Check if user is guest (unsigned)
    if (isGuest) {
      setAlertMessage("You must login at first");
      setAlertType("orange");
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      return;
    }
    
    // TODO: Send request to backend/marketplace
    const request = {
      from: selectedFrom,
      to: selectedSend,
      ...requestData,
      price: calculatedPrice,
      isGuest: isGuest,
      timestamp: new Date().toISOString(),
    };
    
    console.log("Service Request:", request);
    setAlertMessage(`Request submitted successfully! Price: $${calculatedPrice}`);
    setAlertType("green");
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
    
    // Reset form and close modal
    setRequestData({
      packageType: "",
      weight: "",
      description: "",
      name: "",
      email: "",
      phone: "",
      address: "",
    });
    setCalculatedPrice(null);
    setShowRequestForm(false);
    setSelectedFrom(null);
    setSelectedSend(null);
  };

  const features = [
    {
      icon: ChartBarIcon,
      title: "Analytics Dashboard",
      description: "Get real-time insights and analytics to make data-driven decisions for your business.",
    },
    {
      icon: UserGroupIcon,
      title: "Team Collaboration",
      description: "Work seamlessly with your team members and manage projects efficiently.",
    },
    {
      icon: ShieldCheckIcon,
      title: "Secure & Reliable",
      description: "Your data is protected with enterprise-grade security and 99.9% uptime guarantee.",
    },
    {
      icon: RocketLaunchIcon,
      title: "Fast Performance",
      description: "Lightning-fast load times and smooth user experience across all devices.",
    },
  ];

  const benefits = [
    "Real-time data synchronization",
    "Advanced reporting and analytics",
    "Customizable dashboard layouts",
    "Mobile-responsive design",
    "24/7 customer support",
    "Regular feature updates",
  ];

  const navbarRoutes = [
    {
      name: "Features",
      path: "#features",
      icon: null,
    },
    {
      name: "About",
      path: "#about",
      icon: null,
    },
    {
      name: "Contact",
      path: "#contact",
      icon: null,
    },
  ];

  const footerRoutes = [
    { name: "Privacy Policy", path: "#" },
    { name: "Terms of Service", path: "#" },
    { name: "Documentation", path: "#" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        brandName="WUABOX"
        routes={navbarRoutes}
        action={
          <div>
            <Link to="/auth/sign-in" className="mr-2">
              <Button variant="text" size="sm">
                Sign In
              </Button>
            </Link>
            <Link to="/auth/sign-up">
              <Button variant="gradient" size="sm">
                Get Started
              </Button>
            </Link>
          </div>
        }
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-gray-50 via-white to-blue-gray-50 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <Typography
                variant="h1"
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              >
                <span style={{ color: '#7B4DFF' }}>Manage Your Business</span>
                <span style={{ color: '#00FF00' }}> Smarter</span>
              </Typography>
              <Typography
                variant="lead"
                className="text-lg md:text-xl text-blue-gray-600 mb-8"
              >
                WUABOX is a fast, reliable delivery app that connects customers with local merchants and a network of couriers to get packages, groceries, and meals from point A to point B in minutes. Designed for simplicity and speed, WUABOX offers real-time tracking, transparent pricing, and flexible delivery options to fit your schedule.
              </Typography>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth/sign-up">
                  <Button size="lg" variant="gradient" className="w-full sm:w-auto">
                    Start Free Trial
                  </Button>
                </Link>
                <Link to="/auth/sign-in">
                  <Button size="lg" variant="outlined" className="w-full sm:w-auto">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
              <label className="block">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Send Section */}
                  <Card className="border border-blue-gray-200 shadow-lg">
                    <CardBody className="p-6">
                      <Typography variant="h6" className="mb-4 text-blue-gray-900 font-semibold">
                        Send
                      </Typography>
                      <div className="mb-4">
                        <Input
                          type="text"
                          placeholder="Search country..."
                          value={sendSearch}
                          onChange={(e) => setSendSearch(e.target.value)}
                          icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                          className="!border-blue-gray-200 focus:!border-blue-500"
                          labelProps={{
                            className: "before:content-none after:content-none",
                          }}
                        />
                      </div>
                      <div className="max-h-64 overflow-y-auto space-y-2">
                        {filteredSendCountries.length > 0 ? (
                          filteredSendCountries.map((country) => (
                            <button
                              key={country.code}
                              onClick={() => handleSendSelect(country)}
                              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-blue-gray-50 ${
                                selectedSend?.code === country.code
                                  ? "bg-blue-50 border-2 border-blue-500"
                                  : "border border-transparent hover:border-blue-gray-200"
                              }`}
                            >
                              <img
                                src={getFlagUrl(country.code)}
                                alt={`${country.name} flag`}
                                className="w-6 h-4 object-cover rounded-sm border border-blue-gray-200"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                              <Typography variant="small" className="text-blue-gray-700 font-medium">
                                {country.name}
                              </Typography>
                            </button>
                          ))
                        ) : (
                          <Typography variant="small" className="text-blue-gray-500 text-center py-4">
                            No countries found
                          </Typography>
                        )}
                      </div>
                    </CardBody>
                  </Card>

                  {/* From Section */}
                  <Card className="border border-blue-gray-200 shadow-lg">
                    <CardBody className="p-6">
                      <Typography variant="h6" className="mb-4 text-blue-gray-900 font-semibold">
                        From
                      </Typography>
                      <div className="mb-4">
                        <Input
                          type="text"
                          placeholder="Search country..."
                          value={fromSearch}
                          onChange={(e) => setFromSearch(e.target.value)}
                          icon={<MagnifyingGlassIcon className="h-5 w-5" />}
                          className="!border-blue-gray-200 focus:!border-blue-500"
                          labelProps={{
                            className: "before:content-none after:content-none",
                          }}
                        />
                      </div>
                      <div className="max-h-64 overflow-y-auto space-y-2">
                        {filteredFromCountries.length > 0 ? (
                          filteredFromCountries.map((country) => (
                            <button
                              key={country.code}
                              onClick={() => handleFromSelect(country)}
                              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all hover:bg-blue-gray-50 ${
                                selectedFrom?.code === country.code
                                  ? "bg-blue-50 border-2 border-blue-500"
                                  : "border border-transparent hover:border-blue-gray-200"
                              }`}
                            >
                              <img
                                src={getFlagUrl(country.code)}
                                alt={`${country.name} flag`}
                                className="w-6 h-4 object-cover rounded-sm border border-blue-gray-200"
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                              <Typography variant="small" className="text-blue-gray-700 font-medium">
                                {country.name}
                              </Typography>
                            </button>
                          ))
                        ) : (
                          <Typography variant="small" className="text-blue-gray-500 text-center py-4">
                            No countries found
                          </Typography>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </div>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Alert Notification */}
      <div className="fixed top-4 right-4 z-[60] max-w-md">
        <Alert
          open={showAlert}
          color={alertType}
          icon={
            alertType === "green" ? (
              <CheckCircleIcon strokeWidth={2} className="h-6 w-6" />
            ) : (
              <ExclamationTriangleIcon strokeWidth={2} className="h-6 w-6" />
            )
          }
          onClose={() => setShowAlert(false)}
          animate={{
            mount: { y: 0 },
            unmount: { y: -100 },
          }}
        >
          {alertMessage}
        </Alert>
      </div>

      {/* Service Request Modal */}
      {showRequestForm && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fade-in" 
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden flex flex-col animate-modal-slide-up" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-blue-gray-200">
              <Typography variant="h4" className="text-blue-gray-900 font-semibold">
                Create Service Request
              </Typography>
            </div>
            {/* Modal Body */}
            <div className="overflow-y-auto max-h-[70vh] px-6 py-4">
          {/* Route Display */}
          <div className="mb-6 p-4 bg-blue-gray-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <img
                    src={getFlagUrl(selectedFrom?.code)}
                    alt={`${selectedFrom?.name} flag`}
                    className="w-6 h-4 object-cover rounded-sm border border-blue-gray-200"
                  />
                  <Typography variant="small" className="font-semibold">
                    {selectedFrom?.name}
                  </Typography>
                </div>
                <span className="text-blue-gray-400">→</span>
                <div className="flex items-center gap-2">
                  <img
                    src={getFlagUrl(selectedSend?.code)}
                    alt={`${selectedSend?.name} flag`}
                    className="w-6 h-4 object-cover rounded-sm border border-blue-gray-200"
                  />
                  <Typography variant="small" className="font-semibold">
                    {selectedSend?.name}
                  </Typography>
                </div>
              </div>
              {calculatedPrice && (
                <Typography variant="h6" className="text-green-600 font-bold">
                  ${calculatedPrice}
                </Typography>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmitRequest} id="request-form">
            {/* Guest/Registered Toggle */}
            <div className="mb-6 flex gap-4">
              <Button
                type="button"
                variant={isGuest ? "gradient" : "outlined"}
                size="sm"
                onClick={() => setIsGuest(true)}
                className="flex-1"
              >
                Continue as Guest
              </Button>
              <Link to="/auth/sign-in" className="flex-1">
                <Button
                  type="button"
                  variant={!isGuest ? "gradient" : "outlined"}
                  size="sm"
                  fullWidth
                  onClick={() => setIsGuest(false)}
                >
                  Sign In to Continue
                </Button>
              </Link>
            </div>

            {/* Package Details */}
            <div className="space-y-4 mb-4">
              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Package Type
                </Typography>
                <select
                  value={requestData.packageType}
                  onChange={(e) => handleFormChange("packageType", e.target.value)}
                  className="w-full px-3 py-2 border border-blue-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  required
                >
                  <option value="">Select package type</option>
                  <option value="express">Express (Fastest)</option>
                  <option value="standard">Standard</option>
                  <option value="economy">Economy</option>
                </select>
              </div>

              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Weight (kg)
                </Typography>
                <Input
                  type="number"
                  placeholder="Enter weight"
                  value={requestData.weight}
                  onChange={(e) => handleFormChange("weight", e.target.value)}
                  className="!border-blue-gray-200 focus:!border-blue-500"
                  labelProps={{
                    className: "before:content-none after:content-none",
                  }}
                  required
                  min="0.1"
                  step="0.1"
                />
              </div>

              <div>
                <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                  Package Description
                </Typography>
                <Input
                  type="text"
                  placeholder="Brief description of package"
                  value={requestData.description}
                  onChange={(e) => handleFormChange("description", e.target.value)}
                  className="!border-blue-gray-200 focus:!border-blue-500"
                  labelProps={{
                    className: "before:content-none after:content-none",
                  }}
                  required
                />
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Full Name
                  </Typography>
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={requestData.name}
                    onChange={(e) => handleFormChange("name", e.target.value)}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                    required
                  />
                </div>

                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Email
                  </Typography>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={requestData.email}
                    onChange={(e) => handleFormChange("email", e.target.value)}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Phone Number
                  </Typography>
                  <Input
                    type="tel"
                    placeholder="+1234567890"
                    value={requestData.phone}
                    onChange={(e) => handleFormChange("phone", e.target.value)}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                    required
                  />
                </div>

                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Address
                  </Typography>
                  <Input
                    type="text"
                    placeholder="Delivery address"
                    value={requestData.address}
                    onChange={(e) => handleFormChange("address", e.target.value)}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    labelProps={{
                      className: "before:content-none after:content-none",
                    }}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Price Display */}
            {calculatedPrice && (
              <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between">
                  <Typography variant="h6" className="text-blue-gray-900">
                    Estimated Price:
                  </Typography>
                  <Typography variant="h4" className="text-green-600 font-bold">
                    ${calculatedPrice}
                  </Typography>
                </div>
                <Typography variant="small" className="text-blue-gray-600 mt-2">
                  This price will be visible to contractors in the marketplace
                </Typography>
              </div>
            )}
          </form>
            </div>
            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-blue-gray-200 flex justify-end gap-2">
              <Button
                variant="text"
                color="red"
                onClick={handleCloseModal}
              >
                <span>Cancel</span>
              </Button>
              <Button
                type="submit"
                form="request-form"
                variant="gradient"
                disabled={!calculatedPrice}
              >
                <span>Submit Request</span>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-blue-gray-900 mb-4">
             <span style={{ color: '#7B4DFF' }}>Everything You Need</span>
            </Typography>
            <Typography variant="lead" className="text-lg text-blue-gray-600 max-w-2xl mx-auto">
              Powerful features designed to help you work more efficiently and make better decisions.
            </Typography>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map(({ icon, title, description }, index) => (
              <Card key={index} className="border border-blue-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <CardBody className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center mb-4">
                    {React.createElement(icon, {
                      className: "h-6 w-6 text-white",
                    })}
                  </div>
                  <Typography variant="h5" className="mb-2 text-blue-gray-900">
                    {title}
                  </Typography>
                  <Typography variant="small" className="text-blue-gray-600">
                    {description}
                  </Typography>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="w-full lg:w-1/2">
              <img
                src="/img/convenience.jpg"
                alt="Team Collaboration"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
            <div className="w-full lg:w-1/2">
              <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-blue-gray-900 mb-6">
              <span style={{ color: '#00FF00' }}>Built for convenience</span>
              </Typography>
              <Typography variant="lead" className="text-lg text-blue-gray-600 mb-8">
                Our platform is designed with simplicity and speed in mind, WUABOX offers real-time tracking, transparent pricing, and flexible shipping options to fit your schedule.
              </Typography>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <Typography variant="paragraph" className="text-blue-gray-700">
                      {benefit}
                    </Typography>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/auth/sign-up">
                  <Button size="lg" variant="gradient">
                    Get Started Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-500 to-blue-700">
        <div className="container mx-auto px-4 text-center">
          <Typography variant="h2" className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </Typography>
          <Typography variant="lead" className="text-lg text-blue-50 mb-8 max-w-2xl mx-auto">
            Join thousands of teams already using our platform to streamline their workflow and boost productivity.
          </Typography>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth/sign-up">
              <Button size="lg" variant="filled" color="white" className="text-blue-700">
                Start Free Trial
              </Button>
            </Link>
            <Link to="/auth/sign-in">
              <Button size="lg" variant="outlined" color="white" className="border-white text-white hover:bg-white/10">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer
      <Footer
        brandName="WUABOX"
        brandLink="#"
        routes={footerRoutes}
      /> */}
    </div>
  );
}

export default Home;

