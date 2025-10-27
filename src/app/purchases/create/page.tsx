'use client';

import { useState } from 'react';
import AdminLayout from '@/components/layout/AdminLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Building,
  Calendar,
  User,
  Package,
  DollarSign,
  Trash2,
  Save,
  Send
} from 'lucide-react';

export default function CreatePurchaseOrder() {
  const [vendor, setVendor] = useState('');
  const [vendorInfo, setVendorInfo] = useState(null);
  const [orderDate, setOrderDate] = useState('');
  const [expectedDelivery, setExpectedDelivery] = useState('');
  const [priority, setPriority] = useState('');
  const [department, setDepartment] = useState('');
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: '',
    unitPrice: '',
    total: ''
  });

  const vendors = [
    'ABC Corporation',
    'XYZ Limited',
    'DEF Industries',
    'GHI Company',
    'JKL Corporation'
  ];

  const priorities = [
    'Low',
    'Medium',
    'High',
    'Urgent'
  ];

  const departments = [
    'IT',
    'HR',
    'Finance',
    'Operations',
    'Marketing',
    'Sales'
  ];

  const handleVendorSearch = (vendorName: string) => {
    // Mock vendor data - in real app, this would be an API call
    if (vendorName === 'ABC Corporation') {
      setVendorInfo({
        name: 'ABC Corporation',
        contact: 'John Smith',
        phone: '+91 98765 43210',
        email: 'john@abc.com',
        address: '123 Business Park, Mumbai, India'
      });
    }
  };

  const handleAddItem = () => {
    if (newItem.name && newItem.quantity && newItem.unitPrice) {
      const total = parseFloat(newItem.quantity) * parseFloat(newItem.unitPrice);
      setItems([...items, { ...newItem, id: Date.now(), total: total.toFixed(2) }]);
      setNewItem({
        name: '',
        quantity: '',
        unitPrice: '',
        total: ''
      });
    }
  };

  const handleRemoveItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => sum + parseFloat(item.total), 0);
  };

  const calculateTax = () => {
    return calculateSubtotal() * 0.18; // 18% tax
  };

  const calculateShipping = () => {
    return 2000; // Fixed shipping cost
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() + calculateShipping();
  };

  const handleSaveOrder = () => {
  };

  const handleSubmitOrder = () => {
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Create Purchase Order</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create new purchase orders for vendors
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline">
              <Save className="mr-2 h-4 w-4" />
              Save Draft
            </Button>
            <Button>
              <Send className="mr-2 h-4 w-4" />
              Submit Order
            </Button>
          </div>
        </div>

        {/* Vendor Information */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="h-5 w-5 text-blue-500" />
            <h3 className="text-lg font-semibold">Vendor Information</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Vendor
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select vendor..."
                  value={vendor}
                  onChange={(e) => {
                    setVendor(e.target.value);
                    handleVendorSearch(e.target.value);
                  }}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Order Date
              </label>
              <Input
                type="date"
                value={orderDate}
                onChange={(e) => setOrderDate(e.target.value)}
              />
            </div>
          </div>
          
          {vendorInfo && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Vendor Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p><span className="font-medium">Contact:</span> {vendorInfo.contact}</p>
                  <p><span className="font-medium">Phone:</span> {vendorInfo.phone}</p>
                </div>
                <div>
                  <p><span className="font-medium">Email:</span> {vendorInfo.email}</p>
                  <p><span className="font-medium">Address:</span> {vendorInfo.address}</p>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Purchase Order Details */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <ShoppingCart className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-semibold">Purchase Order Details</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Expected Delivery
              </label>
              <Input
                type="date"
                value={expectedDelivery}
                onChange={(e) => setExpectedDelivery(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select priority</option>
                {priorities.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Items to Purchase */}
        <Card className="p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Package className="h-5 w-5 text-purple-500" />
            <h3 className="text-lg font-semibold">Items to Purchase</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Item
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search and select item..."
                  value={newItem.name}
                  onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Quantity
              </label>
              <Input
                type="number"
                placeholder="Enter quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({...newItem, quantity: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Unit Price
              </label>
              <Input
                type="number"
                placeholder="Enter unit price"
                value={newItem.unitPrice}
                onChange={(e) => setNewItem({...newItem, unitPrice: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Total
              </label>
              <Input
                value={newItem.quantity && newItem.unitPrice ? 
                  (parseFloat(newItem.quantity) * parseFloat(newItem.unitPrice)).toFixed(2) : ''}
                disabled
                className="bg-gray-50 dark:bg-gray-800"
              />
            </div>
          </div>

          <Button onClick={handleAddItem} className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        </Card>

        {/* Added Items */}
        {items.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Package className="h-5 w-5 text-orange-500" />
              <h3 className="text-lg font-semibold">Added Items</h3>
            </div>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <p><span className="font-medium">Quantity:</span> {item.quantity}</p>
                        <p><span className="font-medium">Unit Price:</span> ₹{item.unitPrice}</p>
                        <p><span className="font-medium">Total:</span> ₹{item.total}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Order Summary */}
        {items.length > 0 && (
          <Card className="p-6">
            <div className="flex items-center space-x-2 mb-4">
              <DollarSign className="h-5 w-5 text-green-500" />
              <h3 className="text-lg font-semibold">Order Summary</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{calculateSubtotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (18%):</span>
                <span>₹{calculateTax().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹{calculateShipping().toFixed(2)}</span>
              </div>
              <hr className="border-gray-200 dark:border-gray-700" />
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>₹{calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <Button variant="outline" onClick={handleSaveOrder}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button onClick={handleSubmitOrder}>
            <Send className="mr-2 h-4 w-4" />
            Submit Order
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
}
