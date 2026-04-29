import React, { useState, useRef } from "react";
import {
  Typography,
  Card,
  CardBody,
  CardHeader,
  Button,
  Select,
  Option,
} from "@material-tailwind/react";
import {
  PrinterIcon,
  ArrowDownTrayIcon,
  DocumentTextIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/solid";

export function ShippingLabel() {
  const [selectedShipment, setSelectedShipment] = useState(1);
  const labelRef = useRef(null);

  // Mock shipment data for label generation
  const shipments = [
    {
      id: 1,
      trackingNumber: "WUA123456789",
      origin: {
        name: "John Doe",
        company: "ABC Corporation",
        address: "123 Main Street",
        city: "Los Angeles",
        state: "CA",
        zipCode: "90001",
        country: "United States",
        phone: "+1 (555) 123-4567",
      },
      destination: {
        name: "Jane Smith",
        company: "XYZ Ltd",
        address: "456 High Street",
        city: "London",
        state: "",
        zipCode: "SW1A 1AA",
        country: "United Kingdom",
        phone: "+44 20 1234 5678",
      },
      weight: "2.5 kg",
      dimensions: "30 x 20 x 15 cm",
      packageType: "Express",
      carrier: "Fast Express Delivery",
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      trackingNumber: "WUA987654321",
      origin: {
        name: "Mike Johnson",
        company: "Tech Solutions Inc",
        address: "789 Business Ave",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "United States",
        phone: "+1 (555) 987-6543",
      },
      destination: {
        name: "Sarah Williams",
        company: "Global Trading Co",
        address: "321 Commerce Road",
        city: "Berlin",
        state: "",
        zipCode: "10115",
        country: "Germany",
        phone: "+49 30 12345678",
      },
      weight: "5.0 kg",
      dimensions: "40 x 30 x 25 cm",
      packageType: "Standard",
      carrier: "Global Logistics Co",
      createdAt: "2024-01-16",
    },
  ];

  const currentShipment = shipments.find((s) => s.id === selectedShipment) || shipments[0];

  const handlePrint = () => {
    const printContent = labelRef.current;
    const printWindow = window.open("", "_blank");
    
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Shipping Label - ${currentShipment.trackingNumber}</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: Arial, sans-serif;
              }
              .label-container {
                width: 4in;
                height: 6in;
                border: 2px solid #000;
                padding: 15px;
                box-sizing: border-box;
              }
              .label-header {
                text-align: center;
                border-bottom: 2px solid #000;
                padding-bottom: 10px;
                margin-bottom: 15px;
              }
              .label-section {
                margin-bottom: 20px;
                padding: 10px;
                border: 1px solid #ccc;
              }
              .label-section-title {
                font-weight: bold;
                font-size: 12px;
                margin-bottom: 5px;
                text-transform: uppercase;
              }
              .label-address {
                font-size: 11px;
                line-height: 1.4;
              }
              .label-info {
                display: flex;
                justify-content: space-between;
                margin-top: 15px;
                font-size: 10px;
              }
              .barcode-area {
                text-align: center;
                margin-top: 15px;
                padding: 10px;
                border: 1px dashed #000;
              }
              .tracking-number {
                font-size: 16px;
                font-weight: bold;
                letter-spacing: 2px;
              }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 250);
    }
  };

  const handleDownload = () => {
    const printContent = labelRef.current;
    const printWindow = window.open("", "_blank");
    
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Shipping Label - ${currentShipment.trackingNumber}</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                font-family: Arial, sans-serif;
              }
              .label-container {
                width: 4in;
                height: 6in;
                border: 2px solid #000;
                padding: 15px;
                box-sizing: border-box;
              }
              .label-header {
                text-align: center;
                border-bottom: 2px solid #000;
                padding-bottom: 10px;
                margin-bottom: 15px;
              }
              .label-section {
                margin-bottom: 20px;
                padding: 10px;
                border: 1px solid #ccc;
              }
              .label-section-title {
                font-weight: bold;
                font-size: 12px;
                margin-bottom: 5px;
                text-transform: uppercase;
              }
              .label-address {
                font-size: 11px;
                line-height: 1.4;
              }
              .label-info {
                display: flex;
                justify-content: space-between;
                margin-top: 15px;
                font-size: 10px;
              }
              .barcode-area {
                text-align: center;
                margin-top: 15px;
                padding: 10px;
                border: 1px dashed #000;
              }
              .tracking-number {
                font-size: 16px;
                font-weight: bold;
                letter-spacing: 2px;
              }
            </style>
          </head>
          <body>
            ${printContent.innerHTML}
          </body>
        </html>
      `);
      printWindow.document.close();
      
      // Create download link
      const link = document.createElement("a");
      link.href = "data:text/html;charset=utf-8," + encodeURIComponent(printWindow.document.documentElement.outerHTML);
      link.download = `shipping-label-${currentShipment.trackingNumber}.html`;
      link.click();
      
      printWindow.close();
    }
  };

  return (
    <div className="mt-12">
      <div className="mb-6">
        <Typography variant="h4" color="blue-gray" className="mb-2">
          Shipping Label
        </Typography>
        <Typography variant="small" className="text-blue-gray-600">
          Generate and print shipping labels for your shipments
        </Typography>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Select Shipment
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <Select
                value={selectedShipment.toString()}
                onChange={(val) => setSelectedShipment(parseInt(val))}
                label="Choose Shipment"
              >
                {shipments.map((shipment) => (
                  <Option key={shipment.id} value={shipment.id.toString()}>
                    {shipment.trackingNumber}
                  </Option>
                ))}
              </Select>
            </CardBody>
          </Card>

          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Actions
              </Typography>
            </CardHeader>
            <CardBody className="p-6 space-y-4">
              <Button
                variant="gradient"
                fullWidth
                onClick={handlePrint}
                className="flex items-center justify-center gap-2"
              >
                <PrinterIcon className="w-5 h-5" />
                Print Label
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleDownload}
                className="flex items-center justify-center gap-2"
              >
                <ArrowDownTrayIcon className="w-5 h-5" />
                Download Label
              </Button>
            </CardBody>
          </Card>

          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Label Information
              </Typography>
            </CardHeader>
            <CardBody className="p-6 space-y-3">
              <div>
                <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                  Tracking Number
                </Typography>
                <Typography variant="paragraph" className="font-mono">
                  {currentShipment.trackingNumber}
                </Typography>
              </div>
              <div>
                <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                  Carrier
                </Typography>
                <Typography variant="paragraph">
                  {currentShipment.carrier}
                </Typography>
              </div>
              <div>
                <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                  Package Type
                </Typography>
                <Typography variant="paragraph">
                  {currentShipment.packageType}
                </Typography>
              </div>
              <div>
                <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                  Weight
                </Typography>
                <Typography variant="paragraph">
                  {currentShipment.weight}
                </Typography>
              </div>
              <div>
                <Typography variant="small" color="blue-gray" className="mb-1 font-medium">
                  Dimensions
                </Typography>
                <Typography variant="paragraph">
                  {currentShipment.dimensions}
                </Typography>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Label Preview */}
        <div className="lg:col-span-2">
          <Card className="border border-blue-gray-100 shadow-sm">
            <CardHeader className="bg-blue-gray-50 p-4">
              <Typography variant="h6" color="blue-gray">
                Label Preview
              </Typography>
            </CardHeader>
            <CardBody className="p-6">
              <div className="flex justify-center">
                <div
                  ref={labelRef}
                  className="label-container bg-white border-2 border-gray-800 p-4 w-full max-w-md"
                  style={{
                    width: "4in",
                    minHeight: "6in",
                    transform: "scale(0.8)",
                    transformOrigin: "top center",
                  }}
                >
                  {/* Label Header */}
                  <div className="label-header text-center border-b-2 border-gray-800 pb-2 mb-4">
                    <Typography variant="h6" className="font-bold text-gray-900">
                      SHIPPING LABEL
                    </Typography>
                    <Typography variant="small" className="text-gray-600">
                      {currentShipment.carrier}
                    </Typography>
                  </div>

                  {/* From Section */}
                  <div className="label-section mb-4 p-3 border border-gray-300">
                    <Typography variant="small" className="font-bold text-gray-900 mb-2 uppercase text-xs">
                      From (Sender)
                    </Typography>
                    <div className="label-address text-xs text-gray-800">
                      <div className="font-semibold">{currentShipment.origin.name}</div>
                      {currentShipment.origin.company && (
                        <div>{currentShipment.origin.company}</div>
                      )}
                      <div>{currentShipment.origin.address}</div>
                      <div>
                        {currentShipment.origin.city}, {currentShipment.origin.state}{" "}
                        {currentShipment.origin.zipCode}
                      </div>
                      <div>{currentShipment.origin.country}</div>
                      <div className="mt-1">{currentShipment.origin.phone}</div>
                    </div>
                  </div>

                  {/* To Section */}
                  <div className="label-section mb-4 p-3 border-2 border-gray-800 bg-gray-50">
                    <Typography variant="small" className="font-bold text-gray-900 mb-2 uppercase text-xs">
                      To (Recipient)
                    </Typography>
                    <div className="label-address text-xs text-gray-800">
                      <div className="font-semibold">{currentShipment.destination.name}</div>
                      {currentShipment.destination.company && (
                        <div>{currentShipment.destination.company}</div>
                      )}
                      <div>{currentShipment.destination.address}</div>
                      <div>
                        {currentShipment.destination.city}
                        {currentShipment.destination.state && `, ${currentShipment.destination.state}`}{" "}
                        {currentShipment.destination.zipCode}
                      </div>
                      <div>{currentShipment.destination.country}</div>
                      <div className="mt-1">{currentShipment.destination.phone}</div>
                    </div>
                  </div>

                  {/* Package Info */}
                  <div className="label-info mb-4 text-xs">
                    <div>
                      <span className="font-semibold">Weight:</span> {currentShipment.weight}
                    </div>
                    <div>
                      <span className="font-semibold">Dimensions:</span> {currentShipment.dimensions}
                    </div>
                    <div>
                      <span className="font-semibold">Type:</span> {currentShipment.packageType}
                    </div>
                  </div>

                  {/* Barcode Area */}
                  <div className="barcode-area mt-4 p-3 border border-dashed border-gray-400 text-center">
                    <div className="tracking-number font-mono text-lg mb-2">
                      {currentShipment.trackingNumber}
                    </div>
                    <div className="text-xs text-gray-600 mb-2">
                      Scan barcode below
                    </div>
                    <div className="bg-gray-200 h-16 flex items-center justify-center text-xs text-gray-500">
                      [BARCODE PLACEHOLDER]
                      <br />
                      {currentShipment.trackingNumber}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 text-center text-xs text-gray-500">
                    Generated on {new Date(currentShipment.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ShippingLabel;

