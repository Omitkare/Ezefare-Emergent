import React from 'react';
import { Target, Shield, Handshake, TrendingUp, Award, Users } from 'lucide-react';

const Company = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-red-500">Ezefare</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-4xl mx-auto leading-relaxed">
            Ezefare is a corporate transport company built to bring structure, reliability, and professionalism to business transport operations.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-8">
              Who <span className="text-red-500">We Are</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              We work at the intersection of enterprises and professional transport vendors to create dependable, long‑term transport partnerships that support business growth.
            </p>
            <p className="text-white text-xl">
              Ezefare was created to solve real, on‑ground challenges faced by companies and vendors in managing daily corporate transport.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Were Created */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">
              Why Ezefare <span className="text-red-500">Was Created</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-4xl mx-auto mb-6 leading-relaxed">
              Corporate transport is often managed through fragmented vendors, manual coordination, and short‑term arrangements. This leads to inconsistency, dependency, and operational stress for businesses — and instability for vendors.
            </p>
            <p className="text-white text-2xl max-w-3xl mx-auto font-semibold">
              Ezefare was founded with a simple belief:
            </p>
            <p className="text-red-400 text-xl max-w-3xl mx-auto mt-4">
              Corporate transport should be structured, reliable, and scalable — just like any other core business operation.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">
              Our <span className="text-red-500">Approach</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12">
              Ezefare focuses on:
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { text: 'Long‑term partnerships over short‑term transactions' },
              { text: 'Reliability over volume' },
              { text: 'Professionalism over informal arrangements' },
              { text: 'Structure over chaos' }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-red-500/50 transition-all duration-300"
              >
                <p className="text-gray-300 text-lg leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xl text-white mt-12 max-w-3xl mx-auto">
            We believe that strong operations are built through clarity, accountability, and mutual trust between businesses and transport partners.
          </p>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">
              Who We <span className="text-red-500">Work With</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
              <Users size={48} className="text-red-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Businesses</h3>
              <p className="text-gray-300 leading-relaxed">
                Enterprises and MNCs, Growing companies, Institutions and organizations
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
              <Handshake size={48} className="text-red-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Partners</h3>
              <p className="text-gray-300 leading-relaxed">
                Professional fleet owners and transport companies
              </p>
            </div>
          </div>
          <p className="text-center text-xl text-white mt-12 max-w-4xl mx-auto">
            Our approach is designed to support both sides — businesses that need dependable transport and vendors who want stable, professional opportunities.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-8">
              Our <span className="text-red-500">Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: 'Reliability', description: 'We prioritize consistency and dependability in every engagement.' },
              { icon: Target, title: 'Transparency', description: 'Clear communication and fair processes guide our partnerships.' },
              { icon: Award, title: 'Professionalism', description: 'We work only with serious businesses and professional operators.' },
              { icon: TrendingUp, title: 'Long‑Term Thinking', description: 'We focus on sustainable relationships, not short‑term gains.' }
            ].map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-red-500/50 transition-all duration-300"
                >
                  <div className="bg-red-500/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon size={28} className="text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Commitment */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-6 text-red-500">Our Vision</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                To become a trusted corporate transport partner for businesses across India by building a strong, professional, and reliable transport ecosystem.
              </p>
              <p className="text-white text-lg">
                Ezefare aims to support companies as they grow, expand to new cities, and manage increasing transport needs with confidence.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-6 text-red-500">Our Commitment</h2>
              <p className="text-gray-400 text-lg mb-6">Ezefare is committed to:</p>
              <ul className="space-y-3">
                {[
                  'Supporting business continuity',
                  'Respecting transport partners',
                  'Maintaining professional standards',
                  'Building trust through consistent delivery'
                ].map((item, index) => (
                  <li key={index} className="text-gray-300 text-lg">
                    • {item}
                  </li>
                ))}
              </ul>
              <p className="text-white text-lg mt-6">
                We grow only when our partners grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Statement */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ezefare is not just about <span className="text-red-500">transport</span>
          </h2>
          <p className="text-gray-400 text-2xl mb-8">
            It is about building dependable partnerships that keep businesses moving.
          </p>
          <p className="text-white text-xl italic">
            "This company is serious, professional, and built for long‑term business relationships."
          </p>
        </div>
      </section>
    </div>
  );
};

export default Company;
