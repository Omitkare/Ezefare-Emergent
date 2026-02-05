import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const VendorPartnership = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    company_name: '',
    owner_name: '',
    contact_number: '',
    email: '',
    city: '',
    office_address: '',
    fleet_size: '',
    gst_no: '',
    vehicle_type: '',
    operation_details: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Send to backend
      const response = await axios.post(`${API}/vendor-partnership`, formData);
      
      // Send emails via EmailJS
      try {
        await window.emailjs.send("service_garrpgf", "template_cxo26pc", {
          form_type: "Vendor Partnership Application",
          full_name: formData.owner_name,
          email: formData.email,
          phone: formData.contact_number,
          company_name: formData.company_name,
          city: formData.city,
          gst: formData.gst_no,
          address: formData.office_address,
          scale: formData.fleet_size,
          vehicle_type: formData.vehicle_type,
          message: formData.operation_details
        });

        await window.emailjs.send("service_garrpgf", "template_i98elp6", {
          full_name: formData.owner_name,
          email: formData.email,
          form_type: "Vendor Partnership Application"
        });
        
        console.log("EmailJS: Vendor partnership emails sent successfully");
      } catch (emailError) {
        console.error("EmailJS error:", emailError);
      }
      
      toast({
        title: 'Thank You!',
        description: 'Your partnership application has been received. Our team will review and contact you within 48 hours.',
      });
      setFormData({
        company_name: '',
        owner_name: '',
        contact_number: '',
        email: '',
        city: '',
        office_address: '',
        fleet_size: '',
        gst_no: '',
        vehicle_type: '',
        operation_details: ''
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.detail || 'Failed to submit application. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const vehicleTypes = [
    'Sedan',
    'SUV',
    'Mini Bus',
    'Bus',
    'Luxury Vehicle',
    'Tempo Traveller',
    'Multiple Types'
  ];

  const fleetSizes = [
    '1-5 vehicles',
    '6-10 vehicles',
    '11-25 vehicles',
    '26-50 vehicles',
    '51-100 vehicles',
    '100+ vehicles'
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Become a <span className="text-red-500">Vendor Partner</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Join our network of trusted transport vendors and expand your business with enterprise clients across India
          </p>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8">Partnership Application</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-500">Company Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Vendor Company Name *
                    </label>
                    <input
                      type="text"
                      name="company_name"
                      id="vendor_company"
                      value={formData.company_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="ABC Transport Services Pvt Ltd"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Owner Name *
                    </label>
                    <input
                      type="text"
                      name="owner_name"
                      id="owner_name"
                      value={formData.owner_name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="Rajesh Kumar"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-500">Contact Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      name="contact_number"
                      id="contact_number"
                      value={formData.contact_number}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="contact@abctransport.com"
                    />
                  </div>
                </div>
              </div>

              {/* Office Location */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-500">Office Location</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="Hyderabad"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      GST Number *
                    </label>
                    <input
                      type="text"
                      name="gst_no"
                      id="gst"
                      value={formData.gst_no}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                      placeholder="29XXXXX1234X1ZX"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Office Address *
                  </label>
                  <textarea
                    name="office_address"
                    id="office_address"
                    value={formData.office_address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200 resize-none"
                    placeholder="Street address, Building name, Area"
                  />
                </div>
              </div>

              {/* Fleet Information */}
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-500">Fleet Information</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Fleet Size *
                    </label>
                    <select
                      name="fleet_size"
                      id="fleet_size"
                      value={formData.fleet_size}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-red-500 transition-colors duration-200"
                    >
                      <option value="">Select fleet size</option>
                      {fleetSizes.map((size) => (
                        <option key={size} value={size}>{size}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Vehicle Type *
                    </label>
                    <select
                      name="vehicle_type"
                      id="vehicle_type"
                      value={formData.vehicle_type}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-red-500 transition-colors duration-200"
                    >
                      <option value="">Select vehicle type</option>
                      {vehicleTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Operation Details */}
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Tell us about your operation *
                </label>
                <textarea
                  name="operation_details"
                  id="operation_details"
                  value={formData.operation_details}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200 resize-none"
                  placeholder="Describe your services, areas of operation, experience, certifications, and what makes your transport service stand out..."
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting Application...' : 'Submit Application'}
                {!loading && <Send className="ml-2" size={20} />}
              </Button>
            </form>
          </div>

          {/* Requirements Section */}
          <div className="mt-12 bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Partnership Requirements</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Valid transport license and permits',
                'Well-maintained fleet with regular servicing',
                'Comprehensive vehicle insurance',
                'Professional and trained drivers',
                'GPS-enabled vehicles',
                'Safety and compliance certifications'
              ].map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 size={20} className="text-green-400 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VendorPartnership;
