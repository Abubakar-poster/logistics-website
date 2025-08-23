import React, { useState } from "react";
import { Search, Package, Truck, MapPin, CheckCircle, Clock, AlertCircle, Phone, Mail, Calendar, Weight, User, Navigation, Shield, FileText, Download, Share2, Bell } from "lucide-react";

const Track = () => {
  const [trackingId, setTrackingId] = useState("");
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Enhanced mock tracking data with more professional details
  const mockTrackingData = {
    "NG123456": {
      id: "NG123456",
      status: "in-transit",
      priority: "Express",
      title: "Package In Transit",
      description: "Your express shipment is currently being transported to the destination facility",
      estimatedDelivery: "Today, 15:00 - 17:00 WAT",
      currentLocation: "Lagos Main Distribution Hub",
      nextCheckpoint: "Victoria Island Delivery Station",
      recipient: "Mr. John Adebayo",
      sender: "TechMart Nigeria Ltd",
      destination: "Plot 123, Ahmadu Bello Way, Victoria Island, Lagos",
      origin: "Computer Village, Ikeja, Lagos",
      weight: "2.5 kg",
      dimensions: "30 x 20 x 15 cm",
      serviceType: "Express Delivery",
      paymentMethod: "Prepaid",
      deliveryInstructions: "Call recipient upon arrival",
      reference: "TM-2024-08-001",
      lastUpdate: "2 hours ago",
      timeline: [
        { 
          status: "Order Created", 
          date: "Aug 20, 2024 • 10:30 AM", 
          location: "Computer Village, Ikeja", 
          completed: true,
          description: "Shipment label created and order processed",
          agent: "System Generated"
        },
        { 
          status: "Package Collected", 
          date: "Aug 20, 2024 • 14:15 PM", 
          location: "Ikeja Collection Center", 
          completed: true,
          description: "Package picked up by NaijaLogistics courier",
          agent: "Agent: Tunde O."
        },
        { 
          status: "Processing at Hub", 
          date: "Aug 21, 2024 • 08:00 AM", 
          location: "Lagos Main Distribution Hub", 
          completed: true,
          description: "Package sorted and prepared for delivery route",
          agent: "Facility: LOS-001"
        },
        { 
          status: "Out for Delivery", 
          date: "Expected • Aug 22, 2024 • 12:00 PM", 
          location: "Victoria Island Delivery Station", 
          completed: false,
          description: "Package assigned to delivery vehicle",
          agent: "Agent: TBA",
          current: true
        },
        { 
          status: "Delivered", 
          date: "Expected • Aug 22, 2024 • 15:30 PM", 
          location: "Victoria Island, Lagos", 
          completed: false,
          description: "Package delivered to recipient",
          agent: "Agent: TBA"
        }
      ]
    },
    "NG789012": {
      id: "NG789012",
      status: "delivered",
      priority: "Standard",
      title: "Package Delivered Successfully",
      description: "Your shipment has been delivered and signed for by the recipient",
      estimatedDelivery: "Delivered • Aug 21, 2024 • 14:30 WAT",
      currentLocation: "Delivered to Recipient",
      nextCheckpoint: "N/A",
      recipient: "Mrs. Jane Okafor",
      sender: "Fashion Hub Lagos",
      destination: "15 Admiralty Way, Lekki Phase 1, Lagos",
      origin: "Balogun Market, Lagos Island",
      weight: "1.2 kg",
      dimensions: "25 x 15 x 10 cm",
      serviceType: "Standard Delivery",
      paymentMethod: "Cash on Delivery",
      deliveryInstructions: "Leave with security if recipient unavailable",
      reference: "FH-2024-07-892",
      lastUpdate: "1 day ago",
      deliveryProof: {
        signature: "J. Okafor",
        photo: "Package placed at doorstep",
        deliveredBy: "Agent: Blessing A.",
        deliveryTime: "Aug 21, 2024 • 14:30 PM"
      },
      timeline: [
        { 
          status: "Order Created", 
          date: "Aug 19, 2024 • 09:15 AM", 
          location: "Balogun Market, Lagos Island", 
          completed: true,
          description: "Shipment booked via online platform",
          agent: "Customer Portal"
        },
        { 
          status: "Package Collected", 
          date: "Aug 19, 2024 • 16:30 PM", 
          location: "Lagos Island Pickup Point", 
          completed: true,
          description: "Package collected from merchant location",
          agent: "Agent: Samuel K."
        },
        { 
          status: "Processing at Hub", 
          date: "Aug 20, 2024 • 07:45 AM", 
          location: "Lagos Main Distribution Hub", 
          completed: true,
          description: "Package processed and routed for delivery",
          agent: "Facility: LOS-001"
        },
        { 
          status: "Out for Delivery", 
          date: "Aug 21, 2024 • 11:00 AM", 
          location: "Lekki Delivery Station", 
          completed: true,
          description: "Package loaded onto delivery vehicle",
          agent: "Agent: Blessing A."
        },
        { 
          status: "Delivered", 
          date: "Aug 21, 2024 • 14:30 PM", 
          location: "Lekki Phase 1, Lagos", 
          completed: true,
          description: "Package successfully delivered to recipient",
          agent: "Agent: Blessing A.",
          current: true
        }
      ]
    },
    "NG345678": {
      id: "NG345678",
      status: "pending",
      priority: "Express",
      title: "Package Processing",
      description: "Your express shipment is being prepared and will be dispatched shortly",
      estimatedDelivery: "Aug 23, 2024 • 10:00 - 12:00 WAT",
      currentLocation: "Processing Center - Abuja",
      nextCheckpoint: "Abuja Central Hub",
      recipient: "Dr. Michael Okwu",
      sender: "MedSupply Nigeria",
      destination: "National Hospital, Central Area, Abuja FCT",
      origin: "Pharmaceutical Complex, Agege, Lagos",
      weight: "3.8 kg",
      dimensions: "40 x 30 x 20 cm",
      serviceType: "Express Medical",
      paymentMethod: "Corporate Account",
      deliveryInstructions: "Handle with care - Medical supplies",
      reference: "MS-2024-08-156",
      lastUpdate: "30 minutes ago",
      timeline: [
        { 
          status: "Order Created", 
          date: "Aug 21, 2024 • 15:45 PM", 
          location: "Agege, Lagos", 
          completed: true,
          description: "Express medical delivery order placed",
          agent: "Corporate Portal",
          current: true
        },
        { 
          status: "Package Collection", 
          date: "Scheduled • Aug 22, 2024 • 10:00 AM", 
          location: "Agege Collection Center", 
          completed: false,
          description: "Package scheduled for priority pickup",
          agent: "Agent: TBA"
        },
        { 
          status: "Interstate Transit", 
          date: "Expected • Aug 22, 2024 • 18:00 PM", 
          location: "Lagos-Abuja Transit Route", 
          completed: false,
          description: "Package in interstate transportation",
          agent: "Fleet: ABJ-Express-01"
        },
        { 
          status: "Out for Delivery", 
          date: "Expected • Aug 23, 2024 • 08:00 AM", 
          location: "Abuja Central Delivery Station", 
          completed: false,
          description: "Package prepared for final delivery",
          agent: "Agent: TBA"
        },
        { 
          status: "Delivered", 
          date: "Expected • Aug 23, 2024 • 10:30 AM", 
          location: "National Hospital, Abuja", 
          completed: false,
          description: "Package delivered to medical facility",
          agent: "Agent: TBA"
        }
      ]
    }
  };

  const handleTrack = async () => {
    if (!trackingId.trim()) {
      setError("Please enter a valid tracking ID");
      return;
    }

    setIsLoading(true);
    setError("");
    setTrackingData(null);
    setActiveTab("overview");

    // Simulate API call with realistic delay
    setTimeout(() => {
      const data = mockTrackingData[trackingId.toUpperCase()];
      if (data) {
        setTrackingData(data);
      } else {
        setError("Tracking ID not found. Please verify your tracking number and try again. Contact customer service if the issue persists.");
      }
      setIsLoading(false);
    }, 2000);
  };

  const getStatusIcon = (status) => {
    const iconClass = "w-6 h-6";
    switch (status) {
      case "delivered":
        return <CheckCircle className={`${iconClass} text-emerald-600`} />;
      case "in-transit":
        return <Truck className={`${iconClass} text-blue-600`} />;
      case "pending":
        return <Clock className={`${iconClass} text-amber-600`} />;
      default:
        return <Package className={`${iconClass} text-slate-500`} />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-50 text-emerald-800 border-emerald-200 ring-emerald-200";
      case "in-transit":
        return "bg-blue-50 text-blue-800 border-blue-200 ring-blue-200";
      case "pending":
        return "bg-amber-50 text-amber-800 border-amber-200 ring-amber-200";
      default:
        return "bg-slate-50 text-slate-800 border-slate-200 ring-slate-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Express":
        return "bg-red-50 text-red-700 border-red-200";
      case "Standard":
        return "bg-slate-50 text-slate-700 border-slate-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Package Tracking Information',
        text: `Track package ${trackingData.id}: ${trackingData.title}`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Track package ${trackingData.id}: ${trackingData.title} - ${window.location.href}`);
      alert('Tracking information copied to clipboard!');
    }
  };

  const handleDownload = () => {
    const trackingInfo = `
Package Tracking Report
======================

Tracking ID: ${trackingData.id}
Reference: ${trackingData.reference}
Status: ${trackingData.status.toUpperCase()}
Priority: ${trackingData.priority}

Shipment Details:
- From: ${trackingData.origin}
- To: ${trackingData.destination}
- Recipient: ${trackingData.recipient}
- Weight: ${trackingData.weight}
- Dimensions: ${trackingData.dimensions}

Service Information:
- Service Type: ${trackingData.serviceType}
- Payment Method: ${trackingData.paymentMethod}
- Delivery Instructions: ${trackingData.deliveryInstructions}

Current Status:
- Location: ${trackingData.currentLocation}
- Expected Delivery: ${trackingData.estimatedDelivery}
- Last Update: ${trackingData.lastUpdate}

Generated on: ${new Date().toLocaleString()}
    `;

    const blob = new Blob([trackingInfo], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tracking-report-${trackingData.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Professional Header */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-blue-600/20 rounded-full backdrop-blur-sm">
                <Search className="w-12 h-12 text-blue-300" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Package Tracking Portal
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Get real-time visibility into your shipment status with our advanced tracking system. 
              Monitor every step of your package journey from pickup to delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Tracking Input */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200">
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Enter Tracking Information</h2>
              <p className="text-slate-600">Input your tracking ID below to access detailed shipment information</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 items-end max-w-2xl mx-auto">
              <div className="flex-1">
                <label htmlFor="trackingId" className="block text-sm font-semibold text-slate-700 mb-3">
                  Tracking ID / Reference Number
                </label>
                <div className="relative">
                  <input
                    id="trackingId"
                    type="text"
                    placeholder="Enter tracking ID (e.g., NG123456)"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                    onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                    className="w-full px-5 py-4 pl-12 border-2 border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 text-lg font-medium bg-slate-50 transition-all duration-300"
                    disabled={isLoading}
                  />
                  <Package className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
              </div>
              <button
                onClick={handleTrack}
                disabled={isLoading}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 focus:ring-4 focus:ring-blue-500/30 transition-all duration-300 flex items-center gap-3 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02]"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <Search className="w-6 h-6" />
                    Track Shipment
                  </>
                )}
              </button>
            </div>

            {/* Enhanced Sample IDs */}
            <div className="mt-8 text-center">
              <p className="text-sm font-medium text-slate-700 mb-3">Demo Tracking IDs for Testing:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {Object.entries(mockTrackingData).map(([id, data]) => (
                  <button
                    key={id}
                    onClick={() => setTrackingId(id)}
                    className="group px-4 py-2 bg-slate-100 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-lg transition-all duration-200 flex items-center gap-2"
                  >
                    <span className="font-mono font-medium text-slate-700 group-hover:text-blue-700">{id}</span>
                    <span className={`px-2 py-0.5 text-xs rounded-full border ${getPriorityColor(data.priority)}`}>
                      {data.priority}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Error Message */}
        {error && (
          <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900 mb-1">Tracking Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Professional Results Section */}
        {trackingData && (
          <div className="mt-12 space-y-8 pb-16">
            {/* Status Header Card */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-8 py-6 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {getStatusIcon(trackingData.status)}
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{trackingData.title}</h2>
                      <p className="text-slate-600 mt-1">{trackingData.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold border-2 ring-2 ring-opacity-20 ${getStatusColor(trackingData.status)}`}>
                      {trackingData.status.replace('-', ' ').toUpperCase()}
                    </div>
                    <p className="text-sm text-slate-500 mt-2">Last updated: {trackingData.lastUpdate}</p>
                  </div>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-600 rounded-lg">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-semibold text-blue-900">Current Location</span>
                    </div>
                    <p className="text-blue-800 font-medium">{trackingData.currentLocation}</p>
                    {trackingData.nextCheckpoint !== "N/A" && (
                      <p className="text-sm text-blue-600 mt-1">Next: {trackingData.nextCheckpoint}</p>
                    )}
                  </div>

                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl border border-emerald-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-emerald-600 rounded-lg">
                        <Clock className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-semibold text-emerald-900">Delivery Window</span>
                    </div>
                    <p className="text-emerald-800 font-medium">{trackingData.estimatedDelivery}</p>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-xl border border-amber-200">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-amber-600 rounded-lg">
                        <Package className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-semibold text-amber-900">Service Type</span>
                    </div>
                    <p className="text-amber-800 font-medium">{trackingData.serviceType}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`px-2 py-1 text-xs rounded-full border ${getPriorityColor(trackingData.priority)}`}>
                        {trackingData.priority}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-slate-200">
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-lg transition-colors duration-200"
                  >
                    <Download className="w-4 h-4" />
                    Download Report
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 rounded-lg transition-colors duration-200"
                  >
                    <Share2 className="w-4 h-4" />
                    Share Tracking
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 hover:text-blue-900 rounded-lg transition-colors duration-200">
                    <Bell className="w-4 h-4" />
                    Set Notifications
                  </button>
                </div>
              </div>
            </div>

            {/* Enhanced Tabs */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
              <div className="border-b border-slate-200">
                <nav className="flex space-x-8 px-8" aria-label="Tabs">
                  {[
                    { id: 'overview', label: 'Overview', icon: Package },
                    { id: 'timeline', label: 'Timeline', icon: Clock },
                    { id: 'details', label: 'Details', icon: FileText }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`py-6 px-1 border-b-3 font-semibold text-sm flex items-center gap-2 transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'border-blue-600 text-blue-600'
                            : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="p-8">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Shipment Info */}
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <Package className="w-5 h-5 text-blue-600" />
                          Shipment Information
                        </h3>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-slate-600">Tracking ID</p>
                              <p className="font-mono font-bold text-slate-900">{trackingData.id}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-600">Reference</p>
                              <p className="font-medium text-slate-900">{trackingData.reference}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-600">Weight</p>
                              <p className="font-medium text-slate-900">{trackingData.weight}</p>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-600">Dimensions</p>
                              <p className="font-medium text-slate-900">{trackingData.dimensions}</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Delivery Info */}
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                          <Navigation className="w-5 h-5 text-blue-600" />
                          Delivery Information
                        </h3>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div>
                            <p className="text-sm font-medium text-slate-600">Recipient</p>
                            <p className="font-medium text-slate-900">{trackingData.recipient}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Delivery Address</p>
                            <p className="text-slate-900">{trackingData.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Special Instructions</p>
                            <p className="text-slate-700 italic">{trackingData.deliveryInstructions}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Proof (for delivered packages) */}
                    {trackingData.status === 'delivered' && trackingData.deliveryProof && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                        <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center gap-2">
                          <Shield className="w-5 h-5" />
                          Delivery Confirmation
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm font-medium text-emerald-700">Delivered By</p>
                            <p className="font-medium text-emerald-900">{trackingData.deliveryProof.deliveredBy}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-emerald-700">Delivery Time</p>
                            <p className="font-medium text-emerald-900">{trackingData.deliveryProof.deliveryTime}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-emerald-700">Signature</p>
                            <p className="font-medium text-emerald-900">{trackingData.deliveryProof.signature}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-emerald-700">Delivery Notes</p>
                            <p className="text-emerald-800">{trackingData.deliveryProof.photo}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Enhanced Timeline Tab */}
                {activeTab === 'timeline' && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      Shipment Timeline
                    </h3>
                    <div className="space-y-1">
                      {trackingData.timeline.map((event, index) => (
                        <div key={index} className="flex items-start gap-6 pb-8 relative">
                          {/* Timeline Line */}
                          {index !== trackingData.timeline.length - 1 && (
                            <div className={`absolute left-6 top-12 w-0.5 h-16 ${
                              event.completed ? 'bg-blue-300' : 'bg-slate-200'
                            }`}></div>
                          )}
                          
                          {/* Status Icon */}
                          <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center flex-shrink-0 relative z-10 ${
                            event.completed 
                              ? 'bg-blue-600 border-blue-200' 
                              : 'bg-white border-slate-300'
                          } ${event.current ? 'ring-4 ring-blue-200' : ''}`}>
                            {event.completed ? (
                              <CheckCircle className="w-6 h-6 text-white" />
                            ) : (
                              <div className="w-3 h-3 rounded-full bg-slate-400"></div>
                            )}
                          </div>

                          {/* Event Details */}
                          <div className="flex-1 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                            <div className="flex items-start justify-between mb-3">
                              <h4 className={`text-lg font-bold ${event.completed ? 'text-slate-900' : 'text-slate-500'}`}>
                                {event.status}
                              </h4>
                              <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                                {event.date}
                              </span>
                            </div>
                            <p className="text-slate-700 mb-3">{event.description}</p>
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-2 text-slate-600">
                                <MapPin className="w-4 h-4" />
                                {event.location}
                              </span>
                              <span className="text-slate-500">{event.agent}</span>
                            </div>
                            {event.current && (
                              <div className="mt-3 inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                                <div className="w-2 h-2 bg-blue-600 rounded-full mr-2 animate-pulse"></div>
                                Current Status
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Details Tab */}
                {activeTab === 'details' && (
                  <div className="space-y-8">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-blue-600" />
                      Complete Shipment Details
                    </h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Sender Information */}
                      <div className="space-y-6">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <User className="w-5 h-5 text-blue-600" />
                          Sender Information
                        </h4>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div>
                            <p className="text-sm font-medium text-slate-600">Company/Name</p>
                            <p className="font-medium text-slate-900">{trackingData.sender}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Origin Address</p>
                            <p className="text-slate-900">{trackingData.origin}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Reference Number</p>
                            <p className="font-mono text-slate-900">{trackingData.reference}</p>
                          </div>
                        </div>
                      </div>

                      {/* Recipient Information */}
                      <div className="space-y-6">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Navigation className="w-5 h-5 text-blue-600" />
                          Recipient Information
                        </h4>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div>
                            <p className="text-sm font-medium text-slate-600">Recipient Name</p>
                            <p className="font-medium text-slate-900">{trackingData.recipient}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Delivery Address</p>
                            <p className="text-slate-900">{trackingData.destination}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Delivery Instructions</p>
                            <p className="text-slate-700 italic">{trackingData.deliveryInstructions}</p>
                          </div>
                        </div>
                      </div>

                      {/* Package Details */}
                      <div className="space-y-6">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Package className="w-5 h-5 text-blue-600" />
                          Package Specifications
                        </h4>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <p className="text-sm font-medium text-slate-600">Weight</p>
                              <div className="flex items-center gap-2">
                                <Weight className="w-4 h-4 text-slate-500" />
                                <p className="font-medium text-slate-900">{trackingData.weight}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-600">Dimensions</p>
                              <p className="font-medium text-slate-900">{trackingData.dimensions}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Priority Level</p>
                            <span className={`inline-flex px-3 py-1 text-sm rounded-full border ${getPriorityColor(trackingData.priority)}`}>
                              {trackingData.priority}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Service Details */}
                      <div className="space-y-6">
                        <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                          <Truck className="w-5 h-5 text-blue-600" />
                          Service Details
                        </h4>
                        <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                          <div>
                            <p className="text-sm font-medium text-slate-600">Service Type</p>
                            <p className="font-medium text-slate-900">{trackingData.serviceType}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Payment Method</p>
                            <p className="font-medium text-slate-900">{trackingData.paymentMethod}</p>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-600">Estimated Delivery</p>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-slate-500" />
                              <p className="font-medium text-slate-900">{trackingData.estimatedDelivery}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Contact Information */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                      <h4 className="text-lg font-bold text-blue-900 mb-4">Need Help?</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3">
                          <Phone className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-sm font-medium text-blue-700">Customer Service</p>
                            <p className="font-medium text-blue-900">+234-800-TRACK-NG</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-sm font-medium text-blue-700">Email Support</p>
                            <p className="font-medium text-blue-900">support@naijalogistics.ng</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 text-sm text-blue-700">
                        <p>Reference this tracking ID ({trackingData.id}) when contacting customer support for faster assistance.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">NaijaLogistics Tracking</h3>
            <p className="text-slate-400 max-w-2xl mx-auto mb-6">
              Your trusted partner for reliable package delivery across Nigeria. 
              Track your shipments with confidence using our advanced monitoring system.
            </p>
            <div className="flex justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">50K+</div>
                <div className="text-slate-400">Packages Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-400">99.5%</div>
                <div className="text-slate-400">On-Time Delivery</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400">24/7</div>
                <div className="text-slate-400">Customer Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Track;