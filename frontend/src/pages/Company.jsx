import React from 'react';
import { Target, Users, Award, Globe } from 'lucide-react';

const Company = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-red-500">Ezefare</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Transforming corporate transport management across India with technology and innovation
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <div className="bg-red-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Target size={32} className="text-red-500" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                To simplify and streamline corporate transport operations by providing an enterprise-grade platform that ensures compliance, transparency, and efficiency.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <div className="bg-red-500/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                <Globe size={32} className="text-red-500" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-400 leading-relaxed text-lg">
                To become India's most trusted B2B transport management platform, connecting enterprises with verified vendors across the country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Our <span className="text-red-500">Values</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={36} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Customer First</h3>
              <p className="text-gray-400 leading-relaxed">
                We prioritize our customers' needs and build solutions that truly solve their problems
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={36} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Excellence</h3>
              <p className="text-gray-400 leading-relaxed">
                We strive for excellence in everything we do, from product quality to customer service
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-500/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={36} className="text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold mb-4">Innovation</h3>
              <p className="text-gray-400 leading-relaxed">
                We continuously innovate to stay ahead and provide cutting-edge solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Enterprise Clients' },
              { number: '1000+', label: 'Verified Vendors' },
              { number: '50K+', label: 'Trips Managed' },
              { number: '20+', label: 'Cities Covered' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-red-500 mb-2">{stat.number}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;