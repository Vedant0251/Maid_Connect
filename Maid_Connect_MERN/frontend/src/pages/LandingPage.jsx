import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  { id: 'cooking', title: 'Cooking Services', icon: "/assets/cooking.png", desc: 'Enjoy delicious home-cooked meals prepared by professional chefs.' },
  { id: 'cleaning', title: 'Cleaning Services', icon: "/assets/cleaning.png", desc: 'Thorough cleaning for your home, customized to your needs.' },
  { id: 'washing', title: 'Washing Services', icon: "/assets/washing.png", desc: 'Get your laundry done efficiently with our expert washing services.' },
  { id: 'japa', title: 'JAPA Services', icon: "/assets/japa.png", desc: 'We provide postpartum care and assistance for new mothers.' },
  { id: 'full-day', title: 'Full-Day Services', icon: "/assets/24-7.png", desc: 'Comprehensive maid services available throughout the day.' },
  { id: 'nanny', title: 'Nanny Services', icon: "/assets/baby-stroller.png", desc: 'Trustworthy childcare services to take care of your little ones.' },
];

const LandingPage = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl text-white">
        <h1 className="text-5xl font-extrabold mb-4">Find Trusted Maids for Your Home</h1>
        <p className="text-xl opacity-90 mb-8">We connect you with professional, reliable maids for all your cleaning needs.</p>
        <div className="flex justify-center space-x-4">
          <Link to="/book-service" className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-all">Sign Up</Link>
          <Link to="/register-maid" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-indigo-600 transition-all">Maid Registration</Link>
        </div>
      </section>

      {/* Services Grid */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center">
              <img src={service.icon} alt={service.title} className="w-24 h-24 mb-4 object-contain" />
              <h3 className="text-xl font-bold mb-2 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.desc}</p>
              <Link 
                to={`/book-service?service=${service.id}`}
                className="text-indigo-600 font-semibold hover:underline flex items-center mt-auto"
              >
                Learn More & Book →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
