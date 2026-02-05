import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, CheckSquare, Users, Handshake, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';

const Vendors = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Ezefare partners with <span className="text-red-500">professional transport vendors</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-4xl mx-auto mb-8 leading-relaxed">
            We work with fleet owners and transport companies who value structure, professionalism, and consistent business relationships. Ezefare is designed to create stability for vendors by connecting them with serious business clients and organized transport requirements.
          </p>
          <p className="text-white text-xl max-w-3xl mx-auto mb-12">
            We believe vendors are partners — not replaceable resources.
          </p>
          <Button
            asChild
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
          >
            <Link to="/vendor-partnership">
              Partner With Ezefare
              <ArrowRight className="ml-2" size={24} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Vendor Challenges Section */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Common Challenges <span className="text-red-500">Vendors Face</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Many transport vendors face daily challenges such as:
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { text: 'Unstable or irregular business demand' },
              { text: 'Dependency on middlemen or aggregators' },
              { text: 'Short‑term or uncertain contracts' },
              { text: 'Lack of clarity in daily operations' },
              { text: 'Limited access to large companies and MNCs' },
              { text: 'Pressure on pricing instead of service quality' }
            ].map((challenge, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center"
              >
                <p className="text-gray-300 text-lg leading-relaxed">{challenge.text}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-2xl font-semibold text-white mt-12">
            Ezefare exists to change this experience.
          </p>
        </div>
      </section>

      {/* Why Work With Ezefare */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Why Vendors Work <span className="text-red-500">With Ezefare</span>
            </h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-4">
              Ezefare is built to support vendor growth and stability.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: 'Corporate Client Access', description: 'Access to corporate and enterprise clients' },
              { icon: CheckSquare, title: 'Structured Operations', description: 'Structured and predictable transport operations' },
              { icon: Handshake, title: 'Reduced Intermediaries', description: 'Reduced dependency on intermediaries' },
              { icon: CheckCircle2, title: 'Clear Communication', description: 'Clear communication and expectations' },
              { icon: TrendingUp, title: 'Quality Over Price', description: 'Focus on service quality, not price competition' }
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
            Ezefare helps vendors operate with confidence and professionalism.
          </p>
        </div>
      </section>

      {/* What Ezefare Offers */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              What Ezefare <span className="text-red-500">Offers Vendors</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-red-500">Business Stability</h3>
              <p className="text-gray-300 leading-relaxed">
                More consistent opportunities with organized corporate clients.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-red-500">Professional Engagement</h3>
              <p className="text-gray-300 leading-relaxed">
                Clear processes, defined responsibilities, and respectful partnerships.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-red-500">Growth Opportunities</h3>
              <p className="text-gray-300 leading-relaxed">
                Ability to work with larger companies and expand operations over time.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-red-500">Operational Clarity</h3>
              <p className="text-gray-300 leading-relaxed">
                Less confusion, fewer last‑minute changes, and smoother daily operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Vendors Engage */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              How Vendors <span className="text-red-500">Engage With Ezefare</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', text: 'Vendors connect with Ezefare as professional partners' },
              { step: '02', text: 'Basic business and fleet details are shared' },
              { step: '03', text: 'Vendors are considered for corporate transport requirements' },
              { step: '04', text: 'Long‑term working relationships are built over time' }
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
            Ezefare focuses on continuity, not one‑time trips.
          </p>
        </div>
      </section>

      {/* Partnership CTA */}
      <section className="py-20 px-6 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Built for <span className="text-red-500">Long‑Term Partnerships</span>
              </h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Ezefare is not a gig platform or a short‑term booking service.
              </p>
              <p className="text-white text-xl mb-6">We are focused on:</p>
              <ul className="space-y-4">
                {[
                  'Long‑term collaboration',
                  'Mutual growth',
                  'Professional standards',
                  'Trust and reliability'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle2 size={24} className="text-green-400 mr-3 flex-shrink-0" />
                    <span className="text-gray-300 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-white text-lg mt-8">
                As enterprise demand grows, vendor opportunities grow alongside it.
              </p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12">
              <h3 className="text-2xl font-bold mb-6">Ready to Partner?</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Ezefare works only with professional transport vendors who value reliability, compliance, service quality, and long‑term business relationships.
              </p>
              <Button
                asChild
                className="w-full bg-red-500 hover:bg-red-600 text-white py-6 text-lg rounded-xl transition-colors duration-200 mb-4"
              >
                <Link to="/vendor-partnership">Apply as a Fleet Partner</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full bg-transparent border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white py-6 text-lg rounded-xl transition-colors duration-200"
              >
                <Link to="/contact">Explore Corporate Opportunities</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Transport vendors deserve stable, respectful, and
            <span className="text-red-500"> professional partnerships</span>
          </h2>
          <p className="text-gray-400 text-xl mb-12">
            Ezefare helps vendors grow with enterprises — not struggle for short‑term bookings.
          </p>
          <Button
            asChild
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-lg rounded-xl transition-colors duration-200"
          >
            <Link to="/vendor-partnership">
              Start a Vendor Partnership
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Vendors;
