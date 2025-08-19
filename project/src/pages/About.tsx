import React from 'react';
import { Shield, Users, Truck, Award, Target, Heart, Globe } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Shield,
      title: 'Verified Sellers',
      description: 'All our sellers undergo strict verification to ensure product authenticity and quality.'
    },
    {
      icon: Users,
      title: 'Farmer Community',
      description: 'Join over 50,000 farmers who trust AgroConnect for their agricultural needs.'
    },
    {
      icon: Truck,
      title: 'Doorstep Delivery',
      description: 'Fast and reliable delivery directly to your farm, anywhere in the country.'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Every product undergoes quality checks before reaching you.'
    }
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'Founder & CEO',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      description: 'Former agricultural scientist with 15+ years of experience in farming technology.'
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Operations',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg',
      description: 'Supply chain expert ensuring seamless delivery of agricultural products.'
    },
    {
      name: 'Amit Patel',
      role: 'Technology Lead',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg',
      description: 'Building innovative solutions to connect farmers with quality agricultural inputs.'
    }
  ];

  const stats = [
    { number: '50,000+', label: 'Happy Farmers' },
    { number: '1,000+', label: 'Verified Sellers' },
    { number: '10,000+', label: 'Products Available' },
    { number: '500+', label: 'Cities Covered' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About AgroConnect</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Revolutionizing agriculture by connecting farmers directly with verified sellers of quality agricultural inputs.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                At AgroConnect, we believe that every farmer deserves access to genuine, high-quality agricultural inputs at fair prices. Our mission is to eliminate the challenges farmers face in sourcing seeds, fertilizers, and pesticides by creating a transparent, reliable, and efficient digital marketplace.
              </p>
              <div className="flex items-center space-x-4">
                <Target className="h-8 w-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Our Goal</h3>
                  <p className="text-gray-600">Empowering farmers with technology to increase productivity and profitability.</p>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg" 
                alt="Farmers working in field"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose AgroConnect?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to providing the best experience for farmers and sellers alike.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Impact</h2>
            <p className="text-lg text-green-100 max-w-2xl mx-auto">
              Numbers that reflect our commitment to transforming agriculture.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Passionate individuals working to revolutionize agriculture in India.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Farmer First</h3>
              <p className="text-gray-600">Every decision we make is centered around improving the lives of farmers.</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Trust & Transparency</h3>
              <p className="text-gray-600">We believe in complete transparency in pricing, quality, and business practices.</p>
            </div>
            <div className="text-center">
              <Globe className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sustainable Growth</h3>
              <p className="text-gray-600">Promoting sustainable farming practices for a better future.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;