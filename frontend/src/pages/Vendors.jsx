import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, CheckSquare, CreditCard, Headphones, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { vendorBenefits } from '../mock/mockData';

const Vendors = () => {
  const iconMap = {
    'trending-up': TrendingUp,
    'check-square': CheckSquare,
    'credit-card': CreditCard,
    headphones: Headphones
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Partner With
            <span className="text-red-500"> Ezefare</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
            Join our network of trusted transport vendors and grow your business with enterprise clients
          </p>
          <Button
            asChild
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
          >
            <Link to="/vendor-partnership">
              Become a Partner
              <ArrowRight className="ml-2" size={24} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Partner <span className="text-red-500">With Us?</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {vendorBenefits.map((benefit, index) => {
              const Icon = iconMap[benefit.icon];
              return (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-1 text-center"
                >
                  <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon size={28} className="text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Simple <span className="text-red-500">Requirements</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                We make it easy to join our platform with straightforward requirements
              </p>
              <ul className="space-y-4">
                {[
                  'Valid transport license and permits',
                  'Well-maintained fleet with regular servicing',
                  'Comprehensive vehicle insurance',
                  'Professional and trained drivers',
                  'GPS-enabled vehicles',
                  'Safety and compliance certifications'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 size={24} className="text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <h3 className="text-3xl font-bold mb-6">Ready to Partner?</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Fill out our partnership application and our team will review it within 48 hours
              </p>
              <Button
                asChild
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/vendor-partnership">Apply Now</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Vendors;