import React, { useState } from "react";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Input,
  Button,
  Textarea,
  Alert,
} from "@material-tailwind/react";
import {
  TruckIcon,
  MapPinIcon,
  CubeIcon,
  ClipboardDocumentCheckIcon,
  PlusIcon,
  TrashIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import { ArrowRightIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";

export function CreateShipment() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("green");
  const [formData, setFormData] = useState({
    carrier: null,
    originAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },
    destinationAddress: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },
    items: [
      {
        id: 1,
        description: "",
        weight: "",
        length: "",
        width: "",
        height: "",
        quantity: 1,
      },
    ],
  });

  const steps = [
    { number: 1, title: "Select Carrier", icon: TruckIcon },
    { number: 2, title: "Addresses", icon: MapPinIcon },
    { number: 3, title: "Add Items", icon: CubeIcon },
    { number: 4, title: "Review & Confirm", icon: ClipboardDocumentCheckIcon },
  ];

  // Mock carriers for selection
  const carriers = [
    { id: 1, name: "Fast Express Delivery", price: "$25 - $50", rating: 4.8 },
    { id: 2, name: "Global Logistics Co", price: "$30 - $60", rating: 4.6 },
    { id: 3, name: "Premium Shipping Services", price: "$40 - $80", rating: 4.9 },
  ];

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCarrierSelect = (carrier) => {
    setFormData({ ...formData, carrier });
  };

  const handleAddressChange = (type, field, value) => {
    setFormData({
      ...formData,
      [type]: {
        ...formData[type],
        [field]: value,
      },
    });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [
        ...formData.items,
        {
          id: formData.items.length + 1,
          description: "",
          weight: "",
          length: "",
          width: "",
          height: "",
          quantity: 1,
        },
      ],
    });
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const newItems = formData.items.filter((_, i) => i !== index);
      setFormData({ ...formData, items: newItems });
    }
  };

  const handleSubmit = () => {
    // Validate form
    if (!formData.carrier) {
      setAlertMessage("Please select a carrier");
      setAlertType("orange");
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      setCurrentStep(1);
      return;
    }

    if (!formData.originAddress.street || !formData.destinationAddress.street) {
      setAlertMessage("Please fill in all address fields");
      setAlertType("orange");
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      setCurrentStep(2);
      return;
    }

    if (formData.items.some(item => !item.description || !item.weight)) {
      setAlertMessage("Please fill in all item details");
      setAlertType("orange");
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 5000);
      setCurrentStep(3);
      return;
    }

    // TODO: Submit shipment to backend
    console.log("Shipment created:", formData);
    setAlertMessage("Shipment created successfully!");
    setAlertType("green");
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 5000);
    
    // Reset form after successful submission
    setTimeout(() => {
      setFormData({
        carrier: null,
        originAddress: {
          street: "",
          city: "",
          state: "",
          zipCode: "",
          country: "",
        },
        destinationAddress: {
          street: "",
          city: "",
          state: "",
          zipCode: "",
          country: "",
        },
        items: [
          {
            id: 1,
            description: "",
            weight: "",
            length: "",
            width: "",
            height: "",
            quantity: 1,
          },
        ],
      });
      setCurrentStep(1);
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <Typography variant="h6" color="blue-gray" className="mb-4">
              Select a Carrier
            </Typography>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {carriers.map((carrier) => (
                <Card
                  key={carrier.id}
                  className={`border-2 cursor-pointer transition-all ${
                    formData.carrier?.id === carrier.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-blue-gray-100 hover:border-blue-300"
                  }`}
                  onClick={() => handleCarrierSelect(carrier)}
                >
                  <CardBody className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <Typography variant="h6" color="blue-gray" className="mb-1">
                          {carrier.name}
                        </Typography>
                        <Typography variant="small" className="text-blue-gray-600 mb-2">
                          Rating: {carrier.rating} ⭐
                        </Typography>
                        <Typography variant="h6" className="text-green-600 font-bold">
                          {carrier.price}
                        </Typography>
                      </div>
                      {formData.carrier?.id === carrier.id && (
                        <CheckCircleIcon className="w-6 h-6 text-blue-500" />
                      )}
                    </div>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Typography variant="h6" color="blue-gray" className="mb-4">
              Origin & Destination Addresses
            </Typography>

            {/* Origin Address */}
            <Card className="border border-blue-gray-100">
              <CardHeader className="bg-blue-gray-50 p-4">
                <Typography variant="h6" color="blue-gray">
                  Origin Address
                </Typography>
              </CardHeader>
              <CardBody className="p-6 space-y-4">
                <div className="relative">
                  <Input
                    label="Street Address"
                    value={formData.originAddress.street}
                    onChange={(e) =>
                      handleAddressChange("originAddress", "street", e.target.value)
                    }
                    onFocus={() => {
                      // TODO: Trigger address autocomplete
                      // In production, integrate with Google Places API or similar
                    }}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    placeholder="Start typing address..."
                  />
                  {/* Autocomplete suggestions would appear here */}
                  {/* TODO: Add autocomplete dropdown with suggestions */}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    value={formData.originAddress.city}
                    onChange={(e) =>
                      handleAddressChange("originAddress", "city", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                  <Input
                    label="State/Province"
                    value={formData.originAddress.state}
                    onChange={(e) =>
                      handleAddressChange("originAddress", "state", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="ZIP/Postal Code"
                    value={formData.originAddress.zipCode}
                    onChange={(e) =>
                      handleAddressChange("originAddress", "zipCode", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                  <Input
                    label="Country"
                    value={formData.originAddress.country}
                    onChange={(e) =>
                      handleAddressChange("originAddress", "country", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                </div>
              </CardBody>
            </Card>

            {/* Destination Address */}
            <Card className="border border-blue-gray-100">
              <CardHeader className="bg-blue-gray-50 p-4">
                <Typography variant="h6" color="blue-gray">
                  Destination Address
                </Typography>
              </CardHeader>
              <CardBody className="p-6 space-y-4">
                <div className="relative">
                  <Input
                    label="Street Address"
                    value={formData.destinationAddress.street}
                    onChange={(e) =>
                      handleAddressChange("destinationAddress", "street", e.target.value)
                    }
                    onFocus={() => {
                      // TODO: Trigger address autocomplete
                      // In production, integrate with Google Places API or similar
                    }}
                    className="!border-blue-gray-200 focus:!border-blue-500"
                    placeholder="Start typing address..."
                  />
                  {/* Autocomplete suggestions would appear here */}
                  {/* TODO: Add autocomplete dropdown with suggestions */}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    value={formData.destinationAddress.city}
                    onChange={(e) =>
                      handleAddressChange("destinationAddress", "city", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                  <Input
                    label="State/Province"
                    value={formData.destinationAddress.state}
                    onChange={(e) =>
                      handleAddressChange("destinationAddress", "state", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="ZIP/Postal Code"
                    value={formData.destinationAddress.zipCode}
                    onChange={(e) =>
                      handleAddressChange("destinationAddress", "zipCode", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                  <Input
                    label="Country"
                    value={formData.destinationAddress.country}
                    onChange={(e) =>
                      handleAddressChange("destinationAddress", "country", e.target.value)
                    }
                    className="!border-blue-gray-200 focus:!border-blue-500"
                  />
                </div>
              </CardBody>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <Typography variant="h6" color="blue-gray">
                Add Items
              </Typography>
              <Button
                variant="outlined"
                size="sm"
                onClick={addItem}
                className="flex items-center gap-2"
              >
                <PlusIcon className="w-4 h-4" />
                Add Item
              </Button>
            </div>

            <div className="space-y-4">
              {formData.items.map((item, index) => (
                <Card key={item.id} className="border border-blue-gray-100">
                  <CardHeader className="bg-blue-gray-50 p-4 flex items-center justify-between">
                    <Typography variant="h6" color="blue-gray">
                      Item {index + 1}
                    </Typography>
                    {formData.items.length > 1 && (
                      <Button
                        variant="text"
                        color="red"
                        size="sm"
                        onClick={() => removeItem(index)}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardBody className="p-6 space-y-4">
                    <Textarea
                      label="Description"
                      value={item.description}
                      onChange={(e) =>
                        handleItemChange(index, "description", e.target.value)
                      }
                      className="!border-blue-gray-200 focus:!border-blue-500"
                    />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Input
                        type="number"
                        label="Weight (kg)"
                        value={item.weight}
                        onChange={(e) =>
                          handleItemChange(index, "weight", e.target.value)
                        }
                        className="!border-blue-gray-200 focus:!border-blue-500"
                        labelProps={{
                          className: "before:content-none after:content-none",
                        }}
                      />
                      <Input
                        type="number"
                        label="Length (cm)"
                        value={item.length}
                        onChange={(e) =>
                          handleItemChange(index, "length", e.target.value)
                        }
                        className="!border-blue-gray-200 focus:!border-blue-500"
                        labelProps={{
                          className: "before:content-none after:content-none",
                        }}
                      />
                      <Input
                        type="number"
                        label="Width (cm)"
                        value={item.width}
                        onChange={(e) =>
                          handleItemChange(index, "width", e.target.value)
                        }
                        className="!border-blue-gray-200 focus:!border-blue-500"
                        labelProps={{
                          className: "before:content-none after:content-none",
                        }}
                      />
                      <Input
                        type="number"
                        label="Height (cm)"
                        value={item.height}
                        onChange={(e) =>
                          handleItemChange(index, "height", e.target.value)
                        }
                        className="!border-blue-gray-200 focus:!border-blue-500"
                        labelProps={{
                          className: "before:content-none after:content-none",
                        }}
                      />
                    </div>
                    <Input
                      type="number"
                      label="Quantity"
                      value={item.quantity}
                      onChange={(e) =>
                        handleItemChange(index, "quantity", e.target.value)
                      }
                      className="!border-blue-gray-200 focus:!border-blue-500 w-32"
                      labelProps={{
                        className: "before:content-none after:content-none",
                      }}
                      min="1"
                    />
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <Typography variant="h6" color="blue-gray" className="mb-4">
              Review & Confirm
            </Typography>

            {/* Carrier Summary */}
            <Card className="border border-blue-gray-100">
              <CardHeader className="bg-blue-gray-50 p-4">
                <Typography variant="h6" color="blue-gray">
                  Selected Carrier
                </Typography>
              </CardHeader>
              <CardBody className="p-6">
                {formData.carrier ? (
                  <div>
                    <Typography variant="h6" className="mb-1">
                      {formData.carrier.name}
                    </Typography>
                    <Typography variant="small" className="text-blue-gray-600">
                      Rating: {formData.carrier.rating} ⭐ | Price: {formData.carrier.price}
                    </Typography>
                  </div>
                ) : (
                  <Typography variant="small" className="text-red-500">
                    No carrier selected
                  </Typography>
                )}
              </CardBody>
            </Card>

            {/* Addresses Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="border border-blue-gray-100">
                <CardHeader className="bg-blue-gray-50 p-4">
                  <Typography variant="h6" color="blue-gray">
                    Origin
                  </Typography>
                </CardHeader>
                <CardBody className="p-6">
                  <Typography variant="small" className="text-blue-gray-700">
                    {formData.originAddress.street || "Not provided"}
                    <br />
                    {formData.originAddress.city}, {formData.originAddress.state}{" "}
                    {formData.originAddress.zipCode}
                    <br />
                    {formData.originAddress.country}
                  </Typography>
                </CardBody>
              </Card>

              <Card className="border border-blue-gray-100">
                <CardHeader className="bg-blue-gray-50 p-4">
                  <Typography variant="h6" color="blue-gray">
                    Destination
                  </Typography>
                </CardHeader>
                <CardBody className="p-6">
                  <Typography variant="small" className="text-blue-gray-700">
                    {formData.destinationAddress.street || "Not provided"}
                    <br />
                    {formData.destinationAddress.city}, {formData.destinationAddress.state}{" "}
                    {formData.destinationAddress.zipCode}
                    <br />
                    {formData.destinationAddress.country}
                  </Typography>
                </CardBody>
              </Card>
            </div>

            {/* Items Summary */}
            <Card className="border border-blue-gray-100">
              <CardHeader className="bg-blue-gray-50 p-4">
                <Typography variant="h6" color="blue-gray">
                  Items ({formData.items.length})
                </Typography>
              </CardHeader>
              <CardBody className="p-6">
                <div className="space-y-4">
                  {formData.items.map((item, index) => (
                    <div
                      key={item.id}
                      className="pb-4 border-b border-blue-gray-50 last:border-0"
                    >
                      <Typography variant="small" className="font-semibold text-blue-gray-900 mb-2">
                        Item {index + 1}: {item.description || "No description"}
                      </Typography>
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-2 text-xs text-blue-gray-600">
                        <span>Weight: {item.weight || "N/A"} kg</span>
                        <span>Length: {item.length || "N/A"} cm</span>
                        <span>Width: {item.width || "N/A"} cm</span>
                        <span>Height: {item.height || "N/A"} cm</span>
                        <span>Qty: {item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mt-12">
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

      <Typography variant="h4" color="blue-gray" className="mb-8">
        Create New Shipment
      </Typography>

      {/* Step Indicator */}
      <Card className="border border-blue-gray-100 shadow-sm mb-6">
        <CardBody className="p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <React.Fragment key={step.number}>
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 ${
                        isActive
                          ? "bg-blue-500 text-white"
                          : isCompleted
                          ? "bg-green-500 text-white"
                          : "bg-blue-gray-100 text-blue-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircleIcon className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <Typography
                      variant="small"
                      className={`font-medium ${
                        isActive ? "text-blue-500" : "text-blue-gray-400"
                      }`}
                    >
                      {step.title}
                    </Typography>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`flex-1 h-0.5 mx-4 ${
                        isCompleted ? "bg-green-500" : "bg-blue-gray-200"
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Step Content */}
      <Card className="border border-blue-gray-100 shadow-sm mb-6">
        <CardBody className="p-6 min-h-[400px]">
          {renderStepContent()}
        </CardBody>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outlined"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center gap-2"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Previous
        </Button>
        {currentStep < 4 ? (
          <Button
            variant="gradient"
            onClick={handleNext}
            className="flex items-center gap-2"
          >
            Next
            <ArrowRightIcon className="w-4 h-4" />
          </Button>
        ) : (
          <Button variant="gradient" onClick={handleSubmit} size="lg">
            Confirm & Create Shipment
          </Button>
        )}
      </div>
    </div>
  );
}

export default CreateShipment;

