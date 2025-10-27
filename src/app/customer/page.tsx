'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ShoppingBag, 
  CreditCard, 
  Package, 
  Gift, 
  User, 
  MapPin,
  Phone,
  Mail,
  Star,
  TrendingUp,
  Clock,
  CheckCircle,
  Truck,
  Heart
} from 'lucide-react';

export default function CustomerDashboard() {
  const handleViewOrder = (orderId: string) => {
    console.log(`Viewing order: ${orderId}`);
    // Navigate to order details
  };

  const handleTrackOrder = (orderId: string) => {
    console.log(`Tracking order: ${orderId}`);
    // Open tracking modal or page
  };

  const handleCancelOrder = (orderId: string) => {
    if (confirm('Are you sure you want to cancel this order?')) {
      console.log(`Cancelling order: ${orderId}`);
      // Implement cancel logic
    }
  };

  const handleNewOrder = () => {
    console.log('Creating new order');
    // Navigate to order creation
  };

  const handleOrderHistory = () => {
    console.log('Viewing order history');
    // Navigate to order history
  };

  const handleTrackOrders = () => {
    console.log('Viewing all tracked orders');
    // Navigate to tracking page
  };

  const handleCancelOrders = () => {
    console.log('Managing order cancellations');
    // Navigate to cancellation management
  };

  const handleEditProfile = () => {
    console.log('Editing profile');
    // Navigate to profile edit
  };

  const handleChangePassword = () => {
    console.log('Changing password');
    // Navigate to password change
  };

  const handleAddressBook = () => {
    console.log('Managing address book');
    // Navigate to address management
  };

  const handlePaymentMethods = () => {
    console.log('Managing payment methods');
    // Navigate to payment management
  };

  const handlePlaceOrder = () => {
    console.log('Placing new order');
    // Navigate to order placement
  };

  const handleTrackPackage = () => {
    console.log('Tracking package');
    // Navigate to package tracking
  };

  const handleViewRewards = () => {
    console.log('Viewing rewards');
    // Navigate to rewards page
  };

  const handleContactSupport = () => {
    console.log('Contacting support');
    // Navigate to support
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🛒 CUSTOMER DASHBOARD</h1>
          <p className="text-gray-600 mt-2">Your personal shopping and account management</p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Orders Management */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-800">🛍️ ORDERS MANAGEMENT</CardTitle>
              <ShoppingBag className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Active: 3</span>
                  <span className="font-bold text-blue-600">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Completed: 25</span>
                  <span className="font-bold text-green-600">25</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Cancelled: 2</span>
                  <span className="font-bold text-red-600">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total: 30</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">30</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payments & Billing */}
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-green-800">💳 PAYMENTS & BILLING</CardTitle>
              <CreditCard className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Balance: ₹500</span>
                  <span className="font-bold text-green-600">₹500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Due: ₹200</span>
                  <span className="font-bold text-red-600">₹200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Paid: ₹3000</span>
                  <span className="font-bold text-green-600">₹3000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Next: 15th</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">15th</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tracking & Delivery */}
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-800">📦 TRACKING & DELIVERY</CardTitle>
              <Package className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">In Transit: 2</span>
                  <span className="font-bold text-blue-600">2</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Delivered: 20</span>
                  <span className="font-bold text-green-600">20</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Pending: 1</span>
                  <span className="font-bold text-orange-600">1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">ETA: 2 days</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">2 days</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rewards & Loyalty */}
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-orange-800">🎁 REWARDS & LOYALTY</CardTitle>
              <Gift className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Points: 1500</span>
                  <span className="font-bold text-orange-600">1500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Level: Gold</span>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Gold</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Benefits: 5</span>
                  <span className="font-bold text-green-600">5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Expires: 30</span>
                  <Badge variant="secondary" className="bg-red-100 text-red-800">30 days</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Management */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🛍️ ORDER MANAGEMENT</CardTitle>
            <CardDescription>Track and manage your orders</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold">ID</th>
                    <th className="text-left p-3 font-semibold">Product</th>
                    <th className="text-left p-3 font-semibold">Quantity</th>
                    <th className="text-left p-3 font-semibold">Amount</th>
                    <th className="text-left p-3 font-semibold">Status</th>
                    <th className="text-left p-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">001</td>
                    <td className="p-3 font-medium">Laptop</td>
                    <td className="p-3">1</td>
                    <td className="p-3 text-green-600 font-semibold">₹50,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-green-100 text-green-800">Delivered</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline" onClick={() => handleViewOrder('ORD-001')}>View</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">002</td>
                    <td className="p-3 font-medium">Mouse</td>
                    <td className="p-3">2</td>
                    <td className="p-3 text-green-600 font-semibold">₹1,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">In Transit</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline" onClick={() => handleTrackOrder('ORD-002')}>Track</Button>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="p-3">003</td>
                    <td className="p-3 font-medium">Keyboard</td>
                    <td className="p-3">1</td>
                    <td className="p-3 text-green-600 font-semibold">₹2,000</td>
                    <td className="p-3">
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Processing</Badge>
                    </td>
                    <td className="p-3">
                      <Button size="sm" variant="outline" className="text-red-600" onClick={() => handleCancelOrder('ORD-003')}>Cancel</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex gap-2">
              <Button onClick={handleNewOrder}>New Order</Button>
              <Button variant="outline" onClick={handleOrderHistory}>Order History</Button>
              <Button variant="outline" onClick={handleTrackOrders}>Track Orders</Button>
              <Button variant="outline" onClick={handleCancelOrders}>Cancel Orders</Button>
            </div>
          </CardContent>
        </Card>

        {/* Loyalty Program */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">🎁 LOYALTY PROGRAM</CardTitle>
            <CardDescription>Your rewards and loyalty benefits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Points Balance
                </h3>
                <div className="text-2xl font-bold text-blue-600">1,500</div>
                <div className="text-sm text-green-600">Available Points</div>
                <div className="text-sm text-gray-600">Earned this month: 200</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                  <Gift className="h-4 w-4" />
                  Rewards Available
                </h3>
                <div className="text-2xl font-bold text-green-600">5</div>
                <div className="text-sm text-green-600">Active Rewards</div>
                <div className="text-sm text-gray-600">Value: ₹500</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Offers Available
                </h3>
                <div className="text-2xl font-bold text-purple-600">3</div>
                <div className="text-sm text-green-600">Active Offers</div>
                <div className="text-sm text-gray-600">Up to 20% off</div>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  History & Usage
                </h3>
                <div className="text-2xl font-bold text-orange-600">12</div>
                <div className="text-sm text-green-600">Redeemed</div>
                <div className="text-sm text-gray-600">This year</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">👤 PROFILE INFORMATION</CardTitle>
            <CardDescription>Your account details and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">John Doe</div>
                    <div className="text-sm text-gray-500">Customer ID: C001</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">john.doe@email.com</div>
                    <div className="text-sm text-gray-500">Primary Email</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">+91 98765 43210</div>
                    <div className="text-sm text-gray-500">Mobile Number</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">123 Main Street, Mumbai</div>
                    <div className="text-sm text-gray-500">Default Address</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Star className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">Gold Member</div>
                    <div className="text-sm text-gray-500">Loyalty Level</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-gray-400" />
                  <div>
                    <div className="font-medium">5 Wishlist Items</div>
                    <div className="text-sm text-gray-500">Saved for Later</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <Button onClick={handleEditProfile}>Edit Profile</Button>
              <Button variant="outline" onClick={handleChangePassword}>Change Password</Button>
              <Button variant="outline" onClick={handleAddressBook}>Address Book</Button>
              <Button variant="outline" onClick={handlePaymentMethods}>Payment Methods</Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <ShoppingBag className="h-12 w-12 mx-auto text-blue-600 mb-2" />
              <CardTitle className="text-lg">New Order</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" onClick={handlePlaceOrder}>Place Order</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Package className="h-12 w-12 mx-auto text-green-600 mb-2" />
              <CardTitle className="text-lg">Track Orders</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline" onClick={handleTrackPackage}>Track Package</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <Gift className="h-12 w-12 mx-auto text-purple-600 mb-2" />
              <CardTitle className="text-lg">Rewards</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline" onClick={handleViewRewards}>View Rewards</Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader className="text-center">
              <User className="h-12 w-12 mx-auto text-orange-600 mb-2" />
              <CardTitle className="text-lg">Support</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="w-full" variant="outline" onClick={handleContactSupport}>Contact Support</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
