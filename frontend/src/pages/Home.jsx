import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Briefcase, Building2, Car, ArrowRight, CheckCircle2, Users, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { heroData, businessCard, customerCard } from '../mock/mockData';

const Home = () => {
  const featureIcons = {
    'shield-check': Shield,
    'check-circle': CheckCircle,
    'briefcase': Briefcase
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <Badge className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-2 text-sm">
              {heroData.badge}
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-6 leading-tight">
            {heroData.title}{' '}
            <span className="text-red-500">{heroData.titleAccent}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-gray-400 text-center text-lg md:text-xl max-w-4xl mx-auto mb-12 leading-relaxed">
            {heroData.subtitle}
          </p>

          {/* Cards Container */}
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
            {/* Business Card */}
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-300 transform hover:-translate-y-1">
              <Badge className="bg-white/20 text-white border-0 mb-6 px-3 py-1 text-xs">
                {businessCard.badge}
              </Badge>
              <div className="flex items-center mb-4">
                <Building2 size={32} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-white">{businessCard.title}</h2>
              <p className="text-white/90 mb-6 leading-relaxed">
                {businessCard.description}
              </p>
              <ul className="space-y-3 mb-8">
                {businessCard.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 size={20} className="text-white mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className="w-full bg-white text-red-500 hover:bg-gray-100 font-semibold py-6 rounded-xl transition-colors duration-200"
              >
                <Link to={businessCard.ctaLink}>
                  {businessCard.ctaText}
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>

            {/* Vendor Card */}
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-gray-700 transition-all duration-300">
              <Badge className="bg-gray-800 text-gray-400 border-0 mb-6 px-3 py-1 text-xs">
                {customerCard.badge}
              </Badge>
              <div className="flex items-center mb-4">
                <Car size={32} className="text-gray-400" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-white">{customerCard.title}</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {customerCard.description}
              </p>
              <Button
                asChild
                variant="outline"
                className="w-full bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white py-6 rounded-xl transition-colors duration-200"
              >
                <Link to={customerCard.ctaLink}>
                  {customerCard.ctaText}
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
          </div>

          {/* Feature Badges */}
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {heroData.features.map((feature, index) => {
              const Icon = featureIcons[feature.icon];
              return (
                <div
                  key={index}
                  className="flex items-center space-x-2 bg-gray-900 border border-gray-800 rounded-full px-6 py-3 hover:border-gray-700 transition-colors duration-200"
                >
                  <Icon size={20} className="text-green-400" />
                  <span className="text-gray-300 text-sm">{feature.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Ezefare <span className="text-red-500">Exists</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-8">
              Corporate transport is often difficult to manage.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {[
              'Too much dependency on single vendors',
              'Inconsistent service across locations',
              'Lack of transparency',
              'Manual follow‑ups and coordination',
              'Limited control when scaling'
            ].map((problem, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <p className="text-gray-300 text-center">{problem}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-2xl font-semibold text-white">
            Ezefare was created to simplify this.
          </p>
        </div>
      </section>

      {/* What Makes Ezefare Different */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Makes Ezefare <span className="text-red-500">Different</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-4">
              Ezefare is not a cab service and not a booking app.
            </p>
            <p className="text-white text-xl max-w-3xl mx-auto">
              It is a business‑first transport platform designed to bring structure and reliability to corporate travel.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'Multiple verified fleet partners under one platform',
              'Reduced dependency on individual vendors',
              'Clear operational visibility for businesses',
              'Structured engagement with professional transport companies',
              'Built to scale across cities and enterprises'
            ].map((differentiator, index) => (
              <div key={index} className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300">
                <div className="bg-red-500/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <CheckCircle size={24} className="text-red-500" />
                </div>
                <p className="text-gray-300 leading-relaxed">{differentiator}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              How It <span className="text-red-500">Works</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', text: 'Businesses connect with verified transport partners' },
              { step: '02', text: 'Transport is planned and coordinated through Ezefare' },
              { step: '03', text: 'Operations run with better visibility and control' },
              { step: '04', text: 'Companies scale easily across locations' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-red-500/30">
                  <span className="text-red-500 font-bold text-xl">{item.step}</span>
                </div>
                <p className="text-gray-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-2xl font-semibold text-white mt-12">
            No complexity. No dependency.
          </p>
        </div>
      </section>

      {/* Trust & CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Built for <span className="text-red-500">Growth</span>
          </h2>
          <p className="text-gray-400 text-xl mb-8 leading-relaxed">
            Ezefare is built with growth in mind. Whether it's expanding to new cities, managing larger workforces, or supporting structured corporate travel — Ezefare grows with your organization.
          </p>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 mb-8">
            <h3 className="text-2xl font-bold mb-4">Ezefare is built for:</h3>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {['Enterprises', 'MNCs', 'Institutions', 'Professional fleet operators'].map((item, index) => (
                <span key={index} className="bg-red-500/10 text-red-400 border border-red-500/20 px-6 py-2 rounded-full">
                  {item}
                </span>
              ))}
            </div>
            <p className="text-gray-400 text-lg">
              Focused on reliability, transparency, and long‑term partnerships.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold">Corporate transport doesn't have to be complicated.</h3>
            <p className="text-xl text-gray-400">Ezefare makes it structured, reliable, and scalable.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button
                asChild
                className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/demo">
                  Request a Business Demo
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/vendors">
                  Partner With Us
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;