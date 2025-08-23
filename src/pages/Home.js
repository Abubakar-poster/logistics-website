import React, { useState } from 'react';
import { Truck, Package, Clock, Shield, MapPin, Phone, Mail, Star, Menu, X } from 'lucide-react';

const LogisticsWebsite = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const services = [
    {
      icon: <Truck className="w-12 h-12 text-blue-600" />,
      title: "Express Delivery",
      description: "Same-day and next-day delivery across major Nigerian cities"
    },
    {
      icon: <Package className="w-12 h-12 text-green-600" />,
      title: "Cargo Shipping",
      description: "Heavy cargo and bulk shipments nationwide"
    },
    {
      icon: <Clock className="w-12 h-12 text-yellow-600" />,
      title: "Scheduled Delivery",
      description: "Plan your deliveries for specific dates and times"
    },
    {
      icon: <Shield className="w-12 h-12 text-red-600" />,
      title: "Secure Transport",
      description: "Insured and tracked shipments with real-time updates"
    }
  ];

  const testimonials = [
    {
      name: "Adebayo Johnson",
      location: "Lagos",
      rating: 5,
      comment: "Excellent service! My package arrived on time and in perfect condition."
    },
    {
      name: "Fatima Ibrahim",
      location: "Abuja",
      rating: 5,
      comment: "Very reliable logistics company. I use them for all my business shipments."
    },
    {
      name: "Chioma Okafor",
      location: "Port Harcourt",
      rating: 5,
      comment: "Professional staff and competitive prices. Highly recommended!"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
    

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white py-24 lg:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 opacity-40">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content Column */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center bg-gradient-to-r from-yellow-400/20 to-orange-400/20 border border-yellow-400/30 rounded-full px-6 py-2 mb-6 backdrop-blur-sm">
                <span className="text-yellow-400 text-sm font-semibold tracking-wide">🚚 NIGERIA'S #1 LOGISTICS PARTNER</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Fast & Reliable
                </span>
                <br />
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                  Logistics
                </span>
                <br />
                <span className="text-white text-3xl md:text-4xl lg:text-5xl font-bold">
                  Across Nigeria
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed text-blue-100">
                Experience premium logistics services with real-time tracking, same-day delivery, 
                and 99.9% reliability across all 36 Nigerian states.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-10">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">10K+</div>
                  <div className="text-blue-200 text-sm">Daily Deliveries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">99.9%</div>
                  <div className="text-blue-200 text-sm">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">36</div>
                  <div className="text-blue-200 text-sm">States Covered</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400">24/7</div>
                  <div className="text-blue-200 text-sm">Support</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-lg rounded-xl shadow-2xl hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105 hover:shadow-yellow-400/25 transition-all duration-300">
                  <span className="relative z-10 flex items-center">
                    <Package className="w-5 h-5 mr-2" />
                    Book Delivery Now
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-xl blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                </button>
                
                <button className="group px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-lg rounded-xl shadow-xl hover:bg-white/20 hover:border-white/30 transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center">
                    <MapPin className="w-5 h-5 mr-2" />
                    Track Package
                  </span>
                </button>
              </div>
            </div>

            {/* Image Column */}
            <div className="order-1 lg:order-2 relative">
              {/* IMAGE PLACEHOLDER - Replace this div with your actual image */}
              <div className="relative group">
                <div className="bg-gradient-to-br from-blue-400/20 to-purple-500/20 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center shadow-2xl">
                  <div className="mb-4">
                    <Truck className="w-24 h-24 mx-auto text-yellow-400 mb-4" />
                  </div>
                  <p className="text-white/80 text-lg font-medium mb-2">
                    📸 INSERT YOUR HERO IMAGE HERE
                  </p>
                  <p className="text-blue-200 text-sm">
                    Recommended: High-quality image of delivery trucks, 
                    warehouse operations, or happy customers receiving packages.
                    <br />
                    Dimensions: 600x500px or similar aspect ratio.
                  </p>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-10 blur-2xl"></div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-8 -left-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-xl hidden lg:block">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
                  <div>
                    <div className="text-white font-semibold text-sm">Live Tracking</div>
                    <div className="text-blue-200 text-xs">Real-time updates</div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-xl hidden lg:block">
                <div className="flex items-center">
                  <Clock className="w-6 h-6 text-yellow-400 mr-3" />
                  <div>
                    <div className="text-white font-semibold text-sm">Same Day</div>
                    <div className="text-blue-200 text-xs">Express delivery</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-full h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-gray-50"></path>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-6 py-2 mb-6">
              <span className="text-sm font-semibold tracking-wide">🎯 OUR SERVICES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Logistics
              <span className="block text-blue-600">Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From express delivery to heavy cargo, we provide tailored logistics solutions 
              that meet your unique business and personal needs across Nigeria.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group relative bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-gray-100">
                {/* Gradient Background on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    <div className="p-4 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl group-hover:shadow-lg transition-shadow duration-300">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  
                  <button className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors duration-300">
                    Learn More 
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 transform rotate-45 translate-x-8 -translate-y-8"></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="text-gray-600 mb-6">Need a custom logistics solution?</p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-300">
              Contact Our Experts
            </button>
          </div>
        </div>
      </section>

      {/* Tracking Section */}
      <section id="tracking" className="py-24 bg-gradient-to-br from-blue-900 to-indigo-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-2 mb-6">
              <span className="text-yellow-400 text-sm font-semibold tracking-wide">📍 TRACK YOUR PACKAGE</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Real-Time Package
              <span className="block text-yellow-400">Tracking</span>
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Get instant updates on your shipment location, estimated delivery time, 
              and delivery status with our advanced tracking system.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-12 shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-6 mb-8">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Enter tracking number (e.g., SL123456789NG)"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="w-full px-8 py-5 text-lg bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl focus:outline-none focus:ring-4 focus:ring-yellow-400/50 focus:border-yellow-400/50 text-white placeholder-blue-200 transition-all duration-300"
                />
              </div>
              <button className="px-10 py-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold text-lg rounded-xl shadow-xl hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 flex items-center justify-center">
                <MapPin className="w-5 h-5 mr-2" />
                Track Now
              </button>
            </div>
            
            {/* Enhanced tracking results placeholder */}
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <div className="text-center text-blue-200">
                <Package className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
                <h3 className="text-xl font-semibold mb-2 text-white">Enter Tracking Number</h3>
                <p className="text-blue-200 mb-6">
                  Enter your tracking number above to see real-time updates of your package journey
                </p>
                
                {/* Sample tracking steps */}
                <div className="grid md:grid-cols-4 gap-6 mt-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-green-400 rounded-full"></div>
                    </div>
                    <p className="text-sm font-medium text-green-400">Package Received</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                    </div>
                    <p className="text-sm font-medium text-blue-400">In Transit</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-yellow-400 rounded-full"></div>
                    </div>
                    <p className="text-sm font-medium text-yellow-400">Out for Delivery</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                      <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                    </div>
                    <p className="text-sm font-medium text-gray-400">Delivered</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Quick tracking options */}
            <div className="mt-8 text-center">
              <p className="text-blue-200 mb-4">Don't have a tracking number? Try these options:</p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300">
                  Track by Phone
                </button>
                <button className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300">
                  Track by Reference
                </button>
                <button className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                Why Choose SwiftLogistics?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-blue-600 rounded-full p-2 mr-4 mt-1">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Fast Delivery</h3>
                    <p className="text-gray-600">Same-day and next-day delivery options available across Nigeria</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-green-600 rounded-full p-2 mr-4 mt-1">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Secure & Insured</h3>
                    <p className="text-gray-600">All packages are insured and tracked with real-time updates</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-yellow-600 rounded-full p-2 mr-4 mt-1">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Nationwide Coverage</h3>
                    <p className="text-gray-600">Serving all 36 states in Nigeria with reliable logistics network</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Get Instant Quote</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="From (City/State)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <input
                  type="text"
                  placeholder="To (City/State)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <input
                  type="text"
                  placeholder="Package Weight (kg)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option value="">Select Service Type</option>
                  <option value="express">Express Delivery</option>
                  <option value="standard">Standard Delivery</option>
                  <option value="cargo">Cargo Shipping</option>
                </select>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300">
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Trusted by thousands of satisfied customers across Nigeria
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-8 shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.comment}"</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-gray-600">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-300">
              Ready to ship? Contact us for personalized logistics solutions
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="text-center">
              <Phone className="w-12 h-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-gray-300">+234 XXX XXX XXXX</p>
              <p className="text-gray-300">Available 24/7</p>
            </div>
            
            <div className="text-center">
              <Mail className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Email Us</h3>
              <p className="text-gray-300">info@swiftlogistics.ng</p>
              <p className="text-gray-300">support@swiftlogistics.ng</p>
            </div>
            
            <div className="text-center">
              <MapPin className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Visit Us</h3>
              <p className="text-gray-300">[YOUR ADDRESS HERE]</p>
              <p className="text-gray-300">Lagos, Nigeria</p>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="mt-16 max-w-2xl mx-auto">
            <div className="bg-gray-700 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Send us a Message</h3>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300"
                />
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-gray-600 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-white placeholder-gray-300"
                ></textarea>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Truck className="w-8 h-8 text-blue-400 mr-2" />
                <span className="text-2xl font-bold">SwiftLogistics</span>
              </div>
              <p className="text-gray-400 mb-4">
                Nigeria's leading logistics company, delivering excellence across the nation.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Express Delivery</a></li>
                <li><a href="#" className="hover:text-white transition">Cargo Shipping</a></li>
                <li><a href="#" className="hover:text-white transition">Scheduled Delivery</a></li>
                <li><a href="#" className="hover:text-white transition">Secure Transport</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-white transition">Home</a></li>
                <li><a href="#services" className="hover:text-white transition">Services</a></li>
                <li><a href="#tracking" className="hover:text-white transition">Track Package</a></li>
                <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Phone: +234 XXX XXX XXXX</li>
                <li>Email: info@naijalogistics.ng</li>
                <li>Address: Dakata </li>
                <li>Kano , Nigeria</li>
              </ul>
            </div>
          </div>
      
        </div>
      </footer>
    </div>
  );
};

export default LogisticsWebsite;