import React, { useState } from 'react';
import { Clock, Users, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Customers = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Send to backend
      const response = await axios.post(`${API}/waitlist`, { email });
      
      // Send emails via EmailJS
      window.emailjs.send("service_garrpgf", "template_cxo26pc", {
        form_type: "Waitlist Signup",
        full_name: "",
        email: email,
        phone: "",
        company_name: "",
        city: "",
        gst: "",
        address: "",
        scale: "",
        vehicle_type: "",
        message: "Waitlist signup for consumer platform"
      });

      window.emailjs.send("service_garrpgf", "template_i98elp6", {
        full_name: "",
        email: email,
        form_type: "Waitlist Signup"
      });
      
      toast({
        title: 'Success!',
        description: response.data.message,
      });
      setEmail('');
    } catch (error) {
      toast({
        title: 'Error',
        description: error.response?.data?.detail || 'Failed to join waitlist. Please try again.',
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
          <Badge className="bg-gray-800 text-gray-400 border-0 mb-6 px-4 py-2">
            COMING SOON
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Consumer Ride Booking
            <span className="text-red-500"> Experience</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            We're building an exceptional consumer ride booking platform. Currently, we're focused on perfecting our B2B enterprise solution first.
          </p>
        </div>
      </section>

      {/* Waitlist Section */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Join the Waitlist</h2>
            <p className="text-gray-400 mb-8">
              Be the first to know when we launch our consumer platform
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-6 py-4 bg-black border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors duration-200"
              />
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Joining...' : 'Join Waitlist'}
                {!loading && <ArrowRight className="ml-2" size={20} />}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            What to <span className="text-red-500">Expect</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock size={32} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Quick Booking</h3>
              <p className="text-gray-400">Book rides in seconds with our intuitive interface</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Verified Drivers</h3>
              <p className="text-gray-400">All drivers thoroughly vetted for your safety</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar size={32} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Schedule Rides</h3>
              <p className="text-gray-400">Plan your trips in advance with ease</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Customers;