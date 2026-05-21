import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../security/AuthContext.jsx";

const HomePage = () => {
  const { user } = useAuth();

  const features = [
    { icon: "📋", title: "Certificate Requests", desc: "Apply for birth, death, and residence certificates" },
    { icon: "📅", title: "Appointments", desc: "Schedule meetings with Grama Niladhari" },
    { icon: "💬", title: "Messages", desc: "Direct communication channel" },
    { icon: "📢", title: "Notices", desc: "Stay updated with announcements" },
    { icon: "🏠", title: "Households", desc: "Manage household information" },
    { icon: "🌾", title: "Lands", desc: "Land registration and management" },
    { icon: "💰", title: "Payments", desc: "Make secure online payments" },
    { icon: "🏢", title: "Institutions", desc: "Find public institutions nearby" }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="relative min-h-[70vh] bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center p-8">
          <div className="max-w-4xl mx-auto text-center">
            {/* Logo/Icon */}
            <div className="mb-6 inline-block">
              <div className="text-7xl animate-bounce">🌳</div>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary text-transparent bg-clip-text">
              Welcome to GRAMA NILADHARI
            </h1>

            <p className="text-xl md:text-2xl text-base-content/70 mb-4 max-w-2xl mx-auto">
              Your Digital Gateway to Local Government Services
            </p>

            <p className="text-lg text-base-content/60 mb-8 max-w-2xl mx-auto">
              Access essential government services online - request certificates, manage appointments, 
              communicate with officials, and stay informed with the latest notices.
            </p>

            {!user ? (
              <div className="flex gap-4 justify-center flex-wrap">
                <Link to="/login" className="bg-gradient-to-r from-primary to-secondary hover:from-primary/80 hover:to-secondary/80 text-primary-content font-semibold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
                  Login Now
                </Link>
                <Link to="/register" className="bg-base-100 border-2 border-primary text-primary hover:bg-base-200 font-semibold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-lg">
                  Register as Citizen
                </Link>
              </div>
            ) : (
              <div className="bg-primary/10 border-l-4 border-primary p-4 rounded-lg inline-block shadow-lg">
                <p className="text-primary font-semibold">👋 Welcome back, {user.email}!</p>
                <p className="text-primary/80 text-sm">You're all set to access your services</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-base-content">✨ Our Services</h2>
        <p className="text-center text-base-content/60 mb-12 max-w-2xl mx-auto">Comprehensive digital solutions for all your local government needs</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-base-100 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-base-300"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-base-content mb-2">{feature.title}</h3>
              <p className="text-base-content/60 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-base-content">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-content rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Fast & Easy</h3>
            <p className="text-primary-content/90">Submit requests online from anywhere, anytime. No need to visit offices.</p>
          </div>
          <div className="bg-gradient-to-br from-secondary to-secondary/80 text-secondary-content rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3">Secure & Safe</h3>
            <p className="text-secondary-content/90">Your data is protected with industry-standard encryption and security protocols.</p>
          </div>
          <div className="bg-gradient-to-br from-accent to-accent/80 text-accent-content rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-2xl font-bold mb-3">24/7 Available</h3>
            <p className="text-accent-content/90">Access government services anytime, anywhere, on any device.</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center shadow-2xl">
        <h2 className="text-4xl font-bold text-primary-content mb-4">Ready to Get Started?</h2>
        <p className="text-primary-content/90 mb-8 text-lg max-w-2xl mx-auto">
          Join thousands of citizens already using our platform for efficient government services
        </p>
        {!user && (
          <Link to="/register" className="bg-base-100 text-primary hover:bg-base-200 font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 inline-block shadow-lg">
            Create Your Account Today
          </Link>
        )}
      </div>
    </div>
  );
};

export default HomePage;
