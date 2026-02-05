import React, { useState } from 'react';
import { Calendar, Briefcase, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookDemo = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    employees: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Send to backend
      const response = await axios.post(`${API}/demo`, formData);
      
      // Send emails via EmailJS
      try {
        await window.emailjs.send("service_garrpgf", "template_cxo26pc", {
          form_type: "Corporate Client Inquiry",
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company_name: formData.company,
          city: "",
          gst: "",
          address: "",
          scale: formData.employees,
          vehicle_type: "",
          message: formData.message || ""
        });

        await window.emailjs.send("service_garrpgf", "template_i98elp6", {
          full_name: formData.name,
          email: formData.email,
          form_type: "Corporate Client Inquiry"
        });
        
        console.log("EmailJS: Demo emails sent successfully");
      } catch (emailError) {
        console.error("EmailJS error:", emailError);
      }
      
      toast({
        title: 'Thank You!',
        description: 'Your demo request has been received. Our team will contact you within 24 hours.',
      });
      setFormData({ name: '', email: '', phone: '', company: '', employees: '', message: '' });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.detail || 'Failed to submit demo request. Please try again.',
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Book a <span className="text-red-500">Demo</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            See how Ezefare can transform your corporate transport operations. Schedule a personalized demo with our team.
          </p>
        </div>
      </section>

      {/* Demo Form Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="full_name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="work_email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                    placeholder="john@company.com"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="company"
                    id="company_name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
                    placeholder="Company Inc."
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Number of Employees *
                </label>
                <select
                  name="employees"
                  id="employees"
                  value={formData.employees}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white focus:outline-none focus:border-red-500 transition-colors duration-200"
                >
                  <option value="">Select range</option>
                  <option value="1-50">1-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-500">201-500</option>
                  <option value="501-1000">501-1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Tell us about your requirements
                </label>
                <textarea
                  name="message"
                  id="requirements"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200 resize-none"
                  placeholder="What are you looking to achieve with our platform?"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Schedule Demo'}
                {!loading && <ArrowRight className="ml-2" size={20} />}
              </Button>
            </form>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
              <Calendar size={32} className="text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">30-Minute Session</h3>
              <p className="text-gray-400">Quick and comprehensive platform walkthrough</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
              <Briefcase size={32} className="text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Personalized Demo</h3>
              <p className="text-gray-400">Tailored to your specific business needs</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookDemo;