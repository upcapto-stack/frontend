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
  )
}