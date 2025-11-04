'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  Package, 
  MapPin, 
  FileText,
  Search,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Info,
  Download,
  RefreshCw
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  hsnCode: string;
  basePrice: number;
  gstRate: number;
  cessRate: number;
  category: string;
}

interface State {
  id: string;
  name: string;
  code: string;
  gstCode: string;
  region: string;
}

interface TaxCalculation {
  baseAmount: number;
  cgst: number;
  sgst: number;
  igst: number;
  cess: number;
  totalTax: number;
  totalAmount: number;
}

const TaxIntegrationPage = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [taxCalculation, setTaxCalculation] = useState<TaxCalculation | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCalculating, setIsCalculating] = useState(false);

  // Mock data
  useEffect(() => {
    const mockProducts: Product[] = [
      {
        id: '1',
        name: 'Laptop Computer',
        hsnCode: '8471',
        basePrice: 50000,
        gstRate: 18,
        cessRate: 0,
        category: 'Electronics'
      },
      {
        id: '2',
        name: 'Office Chair',
        hsnCode: '9401',
        basePrice: 15000,
        gstRate: 18,
        cessRate: 0,
        category: 'Furniture'
      },
      {
        id: '3',
        name: 'Mobile Phone',
        hsnCode: '8517',
        basePrice: 25000,
        gstRate: 18,
        cessRate: 0,
        category: 'Electronics'
      },
      {
        id: '4',
        name: 'Books',
        hsnCode: '4901',
        basePrice: 500,
        gstRate: 0,
        cessRate: 0,
        category: 'Education'
      }
    ];

    const mockStates: State[] = [
      {
        id: '1',
        name: 'Maharashtra',
        code: 'MH',
        gstCode: '27',
        region: 'West'
      },
      {
        id: '2',
        name: 'Karnataka',
        code: 'KA',
        gstCode: '29',
        region: 'South'
      },
      {
        id: '3',
        name: 'Tamil Nadu',
        code: 'TN',
        gstCode: '33',
        region: 'South'
      },
      {
        id: '4',
        name: 'Delhi',
        code: 'DL',
        gstCode: '07',
        region: 'North'
      }
    ];

    setProducts(mockProducts);
    setStates(mockStates);
  }, []);

  const calculateTax = () => {
    if (!selectedProduct || !selectedState) return;

    setIsCalculating(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      const baseAmount = selectedProduct.basePrice * quantity;
      const gstRate = selectedProduct.gstRate;
      const cessRate = selectedProduct.cessRate;
      
      // Determine if IGST or CGST+SGST based on state
      const isInterState = selectedState.region !== 'West'; // Mock logic
      
      let cgst = 0, sgst = 0, igst = 0;
      
      if (isInterState) {
        igst = (baseAmount * gstRate) / 100;
      } else {
        cgst = (baseAmount * gstRate) / 200; // Half of GST rate
        sgst = (baseAmount * gstRate) / 200; // Half of GST rate
      }
      
      const cess = (baseAmount * cessRate) / 100;
      const totalTax = cgst + sgst + igst + cess;
      const totalAmount = baseAmount + totalTax;

      setTaxCalculation({
        baseAmount,
        cgst,
        sgst,
        igst,
        cess,
        totalTax,
        totalAmount
      });
      
      setIsCalculating(false);
    }, 1000);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.hsnCode.includes(searchTerm)
  );

  const getTaxTypeLabel = () => {
    if (!selectedState) return '';
    const isInterState = selectedState.region !== 'West'; // Mock logic
    return isInterState ? 'IGST' : 'CGST + SGST';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Tax Integration</h1>
              <p className="text-gray-600 mt-2">Configure product tax settings and calculate taxes automatically</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Product</CardTitle>
              <CardDescription>Choose a product to calculate taxes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="search">Search Products</Label>
                <div className="relative mt-2">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="search"
                    placeholder="Search by name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedProduct?.id === product.id ? 'border-blue-500 bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">HSN: {product.hsnCode}</p>
                        <p className="text-sm text-gray-500">₹{product.basePrice}</p>
                      </div>
                      <Badge>GST {product.gstRate}%</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select State</CardTitle>
              <CardDescription>Choose the destination state for tax calculation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    onClick={() => setSelectedState(state)}
                    className={`p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${
                      selectedState?.id === state.id ? 'border-blue-500 bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{state.name}</p>
                        <p className="text-sm text-gray-500">GST Code: {state.gstCode}</p>
                      </div>
                      <Badge variant="outline">{state.code}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {selectedProduct && selectedState && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Tax Calculation</CardTitle>
              <CardDescription>
                Calculate tax for {selectedProduct.name} in {selectedState.name}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="quantity">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="mt-2"
                />
              </div>

              <Button
                onClick={calculateTax}
                disabled={isCalculating}
                className="w-full"
              >
                {isCalculating ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Calculator className="mr-2 h-4 w-4" />
                    Calculate Tax
                  </>
                )}
              </Button>

              {taxCalculation && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Base Amount:</span>
                    <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                  </div>
                  {taxCalculation.cgst > 0 && (
                    <>
                      <div className="flex justify-between">
                        <span>CGST ({selectedProduct.gstRate / 2}%):</span>
                        <span>₹{taxCalculation.cgst.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>SGST ({selectedProduct.gstRate / 2}%):</span>
                        <span>₹{taxCalculation.sgst.toLocaleString()}</span>
                      </div>
                    </>
                  )}
                  {taxCalculation.igst > 0 && (
                    <div className="flex justify-between">
                      <span>IGST ({selectedProduct.gstRate}%):</span>
                      <span>₹{taxCalculation.igst.toLocaleString()}</span>
                    </div>
                  )}
                  {taxCalculation.cess > 0 && (
                    <div className="flex justify-between">
                      <span>CESS ({selectedProduct.cessRate}%):</span>
                      <span>₹{taxCalculation.cess.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between font-bold">
                    <span>Total Tax:</span>
                    <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between text-lg font-bold">
                    <span>Total Amount:</span>
                    <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TaxIntegrationPage;