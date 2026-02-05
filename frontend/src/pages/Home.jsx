import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, CheckCircle, Briefcase, Building2, Car, ArrowRight, CheckCircle2 } from 'lucide-react';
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

            {/* Customer Card */}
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
    </div>
  );
};

export default Home;