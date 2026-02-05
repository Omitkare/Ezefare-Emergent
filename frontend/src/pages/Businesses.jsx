import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Shield, Eye, TrendingUp, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';

const Businesses = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Ezefare helps businesses manage
            <span className="text-red-500"> corporate transport more reliably</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-4xl mx-auto mb-8 leading-relaxed">
            For growing companies and enterprises, transport operations often become complex, vendor‑dependent, and difficult to control across locations. Ezefare brings structure, reliability, and confidence to corporate transport by working with verified transport partners and enterprise‑ready processes.
          </p>
          <p className="text-white text-xl max-w-3xl mx-auto mb-12">
            We help businesses focus on operations — not daily transport coordination.
          </p>
          <Button
            asChild
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
          >
            <Link to="/demo">
              Request a Business Demo
              <ArrowRight className="ml-2" size={24} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Business Problems Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Business Problems <span className="text-red-500">We Solve</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Many businesses struggle with corporate transport because of:
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { text: 'Dependence on a single transport vendor' },
              { text: 'Inconsistent service quality across cities' },
              { text: 'Lack of visibility and control' },
              { text: 'Manual follow‑ups and coordination' },
              { text: 'Difficulty scaling transport as teams grow' }
            ].map((problem, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center"
              >
                <p className="text-gray-300 text-lg leading-relaxed">{problem.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-2xl font-semibold text-white mt-12">
            Ezefare exists to remove these challenges.
          </p>
        </div>
      </section>

      {/* Why Choose Ezefare */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Why Businesses Choose <span className="text-red-500">Ezefare</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-4">
              Ezefare is built specifically for businesses, not individual bookings.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Multiple Transport Partners', description: 'Access to multiple professional transport partners' },
              { icon: Shield, title: 'Reduced Dependency', description: 'Reduced dependency on any single vendor' },
              { icon: Eye, title: 'Better Control', description: 'Better control and visibility over daily transport' },
              { icon: CheckCircle2, title: 'Structured Operations', description: 'Structured and reliable operations' },
              { icon: TrendingUp, title: 'Easy Scalability', description: 'Easy scalability as business expands' }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-red-500/50 transition-all duration-300"
                >
                  <div className="bg-red-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                    <Icon size={28} className="text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xl text-white mt-12">
            Ezefare brings order and predictability to corporate transport.
          </p>
        </div>
      </section>

      {/* Value for Business Teams */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Value for <span className="text-red-500">Business Teams</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-red-500">For Leadership</h3>
              <p className="text-gray-300 leading-relaxed">
                Greater control, reduced risk, and confidence that transport operations will scale smoothly with business growth.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-red-500">For Admin & Operations</h3>
              <p className="text-gray-300 leading-relaxed">
                Less coordination stress, clearer communication, and better day‑to‑day control over transport arrangements.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-red-500">For Multi‑City Businesses</h3>
              <p className="text-gray-300 leading-relaxed">
                Consistency across locations instead of city‑by‑city transport chaos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Businesses Use Ezefare */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              How Businesses <span className="text-red-500">Use Ezefare</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', text: 'Businesses connect with reliable transport partners' },
              { step: '02', text: 'Daily transport operations are managed in a structured way' },
              { step: '03', text: 'Visibility and control improve across teams and locations' },
              { step: '04', text: 'Transport scales smoothly as the company grows' }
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
            Simple, reliable, and business‑focused.
          </p>
        </div>
      </section>

      {/* Built for Growth */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Built for <span className="text-red-500">Growth</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Ezefare supports businesses at every stage:
              </p>
              <ul className="space-y-4">
                {[
                  'Growing teams',
                  'Expanding to new cities',
                  'Managing larger daily transport needs'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 size={24} className="text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white text-xl mt-8">
                As your business grows, Ezefare grows with you.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <div className="text-center mb-8">
                <Globe size={48} className="text-red-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Trust & Professionalism</h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  Ezefare works with Enterprises, MNCs, Institutions, and Professional transport companies.
                </p>
                <p className="text-white">
                  Focused on long‑term partnerships, reliability, and operational clarity.
                </p>
              </div>
              <Button
                asChild
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/demo">Talk to Our Business Team</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Corporate transport should support business growth
            <span className="text-red-500"> — not slow it down</span>
          </h2>
          <p className="text-gray-400 text-xl mb-12">
            Ezefare makes corporate transport reliable, structured, and scalable.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
              <Link to="/contact">Start a Business Discussion</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Businesses;
