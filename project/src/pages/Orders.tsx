import React, { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  total: number;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  shippingAddress: string;
  trackingNumber?: string;
}

const Orders: React.FC = () => {
  const { user } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  // Mock orders data
  const orders: Order[] = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 4250,
      items: [
        {
          id: '1',
          name: 'Premium Hybrid Tomato Seeds',
          quantity: 2,
          price: 450,
          image: 'https://images.pexels.com/photos/1382394/pexels-photo-1382394.jpeg'
        },
        {
          id: '4',
          name: 'NPK Complex Fertilizer 19:19:19',
          quantity: 2,
          price: 1850,
          image: 'https://images.pexels.com/photos/2132220/pexels-photo-2132220.jpeg'
        }
      ],
      shippingAddress: 'Village Rampur, District Meerut, UP - 250001',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      status: 'shipped',
      total: 2400,
      items: [
        {
          id: '6',
          name: 'DAP Fertilizer',
          quantity: 1,
          price: 2400,
          image: 'https://images.pexels.com/photos/2749165/pexels-photo-2749165.jpeg'
        }
      ],
      shippingAddress: 'Village Rampur, District Meerut, UP - 250001',
      trackingNumber: 'TRK987654321'
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      status: 'processing',
      total: 1450,
      items: [
        {
          id: '7',
          name: 'Neem Oil Concentrate',
          quantity: 1,
          price: 650,
          image: 'https://images.pexels.com/photos/2518861/pexels-photo-2518861.jpeg'
        },
        {
          id: '5',
          name: 'Organic Vermicompost',
          quantity: 1,
          price: 800,
          image: 'https://images.pexels.com/photos/1350658/pexels-photo-1350658.jpeg'
        }
      ],
      shippingAddress: 'Village Rampur, District Meerut, UP - 250001'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'processing':
        return <Package className="h-5 w-5 text-blue-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-purple-500" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Please login to view your orders</h2>
        <p className="text-gray-600">You need to be logged in to access your order history</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-600 mt-2">Track and manage your agricultural product orders</p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Order Header */}
            <div className="bg-gray-50 px-6 py-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(order.status)}
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">₹{order.total.toLocaleString()}</div>
                  <button
                    onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                    className="text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                  </button>
                </div>
              </div>
            </div>

            {/* Order Details */}
            {selectedOrder === order.id && (
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Order Items */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h4>
                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-900">{item.name}</h5>
                            <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                            <p className="text-sm font-medium text-green-600">₹{item.price} each</p>
                          </div>
                          <div className="text-right">
                            <div className="font-semibold text-gray-900">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping & Tracking */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Shipping Information</h4>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-gray-400 mt-1" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Delivery Address</p>
                          <p className="text-sm text-gray-600">{order.shippingAddress}</p>
                        </div>
                      </div>
                      
                      {order.trackingNumber && (
                        <div className="flex items-start space-x-3">
                          <Truck className="h-5 w-5 text-gray-400 mt-1" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">Tracking Number</p>
                            <p className="text-sm text-green-600 font-mono">{order.trackingNumber}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-start space-x-3">
                        <Phone className="h-5 w-5 text-gray-400 mt-1" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Support</p>
                          <p className="text-sm text-gray-600">Call 1800-123-4567 for assistance</p>
                        </div>
                      </div>
                    </div>

                    {order.status === 'shipped' && (
                      <button className="mt-4 w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 font-medium">
                        Track Package
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12">
          <Package className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-6">Start shopping for agricultural products to see your orders here</p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 font-medium">
            Browse Products
          </button>
        </div>
      )}
    </div>
  );
};

export default Orders;