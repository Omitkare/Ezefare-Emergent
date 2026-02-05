import React from 'react';
import { Link } from 'react-router-dom';
import { Users, FileCheck, Truck, Calendar, BarChart, DollarSign, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { businessFeatures } from '../mock/mockData';

const Businesses = () => {
  const iconMap = {
    users: Users,
    'file-check': FileCheck,
    truck: Truck,
    calendar: Calendar,
    'bar-chart': BarChart,
    'dollar-sign': DollarSign
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Enterprise Transport Management
            <span className="text-red-500"> Platform</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            Complete vendor lifecycle management, compliance tracking, and operational visibility for your organization
          </p>
          <Button
            asChild
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
          >
            <Link to="/demo">
              Schedule a Demo
              <ArrowRight className="ml-2" size={24} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Everything You Need to <span className="text-red-500">Manage Transport</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {businessFeatures.map((feature, index) => {
              const Icon = iconMap[feature.icon];
              return (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="bg-red-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-red-500" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Built for <span className="text-red-500">Enterprise Teams</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Our platform is designed specifically for HR, Admin, and Operations teams managing corporate transport at scale.
              </p>
              <ul className="space-y-4">
                {[
                  'Centralized vendor database',
                  'Automated compliance alerts',
                  'Real-time trip tracking',
                  'Custom reporting dashboards',
                  'Role-based access control',
                  'API integrations'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 size={24} className="text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
              <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-gray-400 mb-8">Book a personalized demo with our team</p>
              <Button
                asChild
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/demo">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Businesses;