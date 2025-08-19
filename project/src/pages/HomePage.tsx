import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Shield, Star, Users, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const categories = [
    {
      id: 'seeds',
      name: 'Seeds',
      image: 'https://images.pexels.com/photos/1382394/pexels-photo-1382394.jpeg',
      description: 'High-quality certified seeds for optimal yield'
    },
    {
      id: 'fertilizers',
      name: 'Fertilizers',
      image: 'https://images.pexels.com/photos/2132220/pexels-photo-2132220.jpeg',
      description: 'Organic and chemical fertilizers for soil enrichment'
    },
    {
      id: 'pesticides',
      name: 'Pesticides',
      image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg',
      description: 'Effective pest control solutions for healthy crops'
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Sellers',
      description: 'All our sellers are verified and certified to ensure product authenticity'
    },
    {
      icon: Star,
      title: 'Quality Assurance',
      description: 'Every product undergoes quality checks before reaching you'
    },
    {
      icon: Truck,
      title: 'Doorstep Delivery',
      description: 'Fast and reliable delivery directly to your farm'
    },
    {
      icon: Users,
      title: '50,000+ Farmers',
      description: 'Join thousands of satisfied farmers across the country'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Trusted Partner in<br />
              <span className="text-green-300">Modern Agriculture</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Connect directly with verified sellers. Get genuine agricultural inputs at transparent prices with doorstep delivery.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link 
                to="/products" 
                className="bg-white text-green-800 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link 
                to="/sellers" 
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors"
              >
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Find the best agricultural inputs for your farming needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link 
                key={category.id}
                to={`/products/${category.id}`}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-green-600 font-medium">
                    Explore <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose AgroConnect?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We're committed to revolutionizing how farmers access agricultural inputs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
                  <feature.icon className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-lg text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of farmers who trust AgroConnect for their agricultural needs
          </p>
          <Link 
            to="/products" 
            className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
          >
            Start Shopping
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;