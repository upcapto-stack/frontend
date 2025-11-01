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

  
  const handleDownloadclassNameh4w4ExportCalculation = () => {
    console.log('<Download className="h-4 w-4" />
                Export Calculation clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                Export Calculation functionality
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
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4ExportCalculation}>
                <Download className="h-4 w-4" />
                Export Calculation
              </Button>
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

  
  const handleRefreshCwclassNameh4w4RefreshData = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                Refresh Data clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                Refresh Data functionality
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

  
  const handleDownloadclassNameh4w4ExportCalculation = () => {
    console.log('<Download className="h-4 w-4" />
                Export Calculation clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                Export Calculation functionality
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
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4ExportCalculation}>
                <Download className="h-4 w-4" />
                Export Calculation
              </Button>
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4RefreshData}>
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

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

  
  const handleRefreshCwclassNameh4w4RefreshData = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                Refresh Data clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                Refresh Data functionality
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
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export Calculation
              </Button>
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4RefreshData}>
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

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

  
  const handleRefreshCwclassNameh4w4RefreshData = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                Refresh Data clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                Refresh Data functionality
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

  
  const handleDownloadclassNameh4w4ExportCalculation = () => {
    console.log('<Download className="h-4 w-4" />
                Export Calculation clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                Export Calculation functionality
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

  
  const handleDownloadclassNameh4w4ExportCalculation = () => {
    console.log('<Download className="h-4 w-4" />
                Export Calculation clicked');
    // TODO: Implement <Download className="h-4 w-4" />
                Export Calculation functionality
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
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4ExportCalculation}>
                <Download className="h-4 w-4" />
                Export Calculation
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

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

  
  const handleRefreshCwclassNameh4w4RefreshData = () => {
    console.log('<RefreshCw className="h-4 w-4" />
                Refresh Data clicked');
    // TODO: Implement <RefreshCw className="h-4 w-4" />
                Refresh Data functionality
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
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleDownloadclassNameh4w4ExportCalculation}>
                <Download className="h-4 w-4" />
                Export Calculation
              </Button>
              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4RefreshData}>
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

              <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleRefreshCwclassNameh4w4RefreshData}>
                <RefreshCw className="h-4 w-4" />
                Refresh Data
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;

            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Product Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Configuration
              </CardTitle>
              <CardDescription>
                Select a product and configure its tax settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Product Search */}
              <div>
                <Label htmlFor="productSearch">Search Products</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="productSearch"
                    placeholder="Search by product name or HSN code..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Product List */}
              <div className="max-h-64 overflow-y-auto space-y-2">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedProduct?.id === product.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">
                          HSN: {product.hsnCode} | Category: {product.category}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">₹{product.basePrice.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{product.gstRate}% GST</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Product Details */}
              {selectedProduct && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected Product</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <span className="ml-2 font-medium">{selectedProduct.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">HSN Code:</span>
                      <span className="ml-2 font-medium">{selectedProduct.hsnCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base Price:</span>
                      <span className="ml-2 font-medium">₹{selectedProduct.basePrice.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Rate:</span>
                      <span className="ml-2 font-medium">{selectedProduct.gstRate}%</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* State Selection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                State Configuration
              </CardTitle>
              <CardDescription>
                Select the destination state for tax calculation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* State List */}
              <div className="space-y-2">
                {states.map((state) => (
                  <div
                    key={state.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedState?.id === state.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedState(state)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{state.name}</div>
                        <div className="text-sm text-gray-500">
                          Code: {state.code} | GST Code: {state.gstCode} | Region: {state.region}
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline">{state.region}</Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected State Details */}
              {selectedState && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-2">Selected State</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">State:</span>
                      <span className="ml-2 font-medium">{selectedState.name}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Code:</span>
                      <span className="ml-2 font-medium">{selectedState.code}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">GST Code:</span>
                      <span className="ml-2 font-medium">{selectedState.gstCode}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Region:</span>
                      <span className="ml-2 font-medium">{selectedState.region}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Tax Calculation */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Tax Calculation
            </CardTitle>
            <CardDescription>
              Configure quantity and calculate taxes automatically
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="mt-1"
                  />
                </div>

                {selectedProduct && selectedState && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium mb-2">Tax Configuration</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span className="font-medium">{selectedProduct.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>HSN Code:</span>
                        <span className="font-medium">{selectedProduct.hsnCode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>GST Rate:</span>
                        <span className="font-medium">{selectedProduct.gstRate}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax Type:</span>
                        <span className="font-medium">{getTaxTypeLabel()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Destination:</span>
                        <span className="font-medium">{selectedState.name}</span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  onClick={calculateTax}
                  disabled={!selectedProduct || !selectedState || isCalculating}
                  className="w-full"
                >
                  {isCalculating ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    <>
                      <Calculator className="h-4 w-4 mr-2" />
                      Calculate Tax
                    </>
                  )}
                </Button>
              </div>

              {/* Results Section */}
              <div>
                {taxCalculation ? (
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      Tax Calculation Results
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Base Amount:</span>
                        <span className="font-medium">₹{taxCalculation.baseAmount.toLocaleString()}</span>
                      </div>
                      {taxCalculation.cgst > 0 && (
                        <div className="flex justify-between">
                          <span>CGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.cgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.sgst > 0 && (
                        <div className="flex justify-between">
                          <span>SGST (9%):</span>
                          <span className="font-medium">₹{taxCalculation.sgst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.igst > 0 && (
                        <div className="flex justify-between">
                          <span>IGST (18%):</span>
                          <span className="font-medium">₹{taxCalculation.igst.toLocaleString()}</span>
                        </div>
                      )}
                      {taxCalculation.cess > 0 && (
                        <div className="flex justify-between">
                          <span>CESS:</span>
                          <span className="font-medium">₹{taxCalculation.cess.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="border-t pt-2">
                        <div className="flex justify-between font-medium">
                          <span>Total Tax:</span>
                          <span>₹{taxCalculation.totalTax.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total Amount:</span>
                          <span>₹{taxCalculation.totalAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg text-center">
                    <Info className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500">Select a product and state to calculate taxes</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Integration Status */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Integration Status
            </CardTitle>
            <CardDescription>
              Current integration status with other modules
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Product Management</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">Invoice System</div>
                  <div className="text-sm text-gray-600">Connected</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div>
                  <div className="font-medium">Reporting System</div>
                  <div className="text-sm text-gray-600">Pending</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TaxIntegrationPage;
