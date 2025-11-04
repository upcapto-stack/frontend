'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  CheckCircle, 
  AlertTriangle, 
  Clock,
  Upload,
  Download,
  Eye,
  FileText,
  Building,
  User,
  CreditCard,
  TrendingUp,
  Calendar,
  Shield,
  AlertCircle
} from 'lucide-react';

interface PANVerificationResult {
  pan: string;
  status: 'valid' | 'invalid' | 'pending';
  nameMatch: string;
  lastVerified: string;
  verificationMethod: 'auto' | 'manual';
  totalTDSEntries: number;
  totalTDSAmount: number;
  lastTDSEntry: string;
  averageMonthlyTDS: number;
}

interface Document {
  id: string;
  type: string;
  uploadDate: string;
  status: 'valid' | 'invalid' | 'pending';
  fileName: string;
  fileSize: string;
}

const PANVerificationInterface = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [verificationResult, setVerificationResult] = useState<PANVerificationResult | null>(null);
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: '1',
      type: 'PAN Card Copy',
      uploadDate: '2024-01-10',
      status: 'valid',
      fileName: 'pan_card_abc_construction.pdf',
      fileSize: '2.3 MB'
    },
    {
      id: '2',
      type: 'GST Certificate',
      uploadDate: '2024-01-08',
      status: 'valid',
      fileName: 'gst_certificate_abc.pdf',
      fileSize: '1.8 MB'
    },
    {
      id: '3',
      type: 'Bank Statement',
      uploadDate: '2024-01-05',
      status: 'valid',
      fileName: 'bank_statement_abc.pdf',
      fileSize: '3.2 MB'
    }
  ]);

  const [isVerifying, setIsVerifying] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid': return 'bg-green-100 text-green-800';
      case 'invalid': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'valid': return <CheckCircle className="h-4 w-4" />;
      case 'invalid': return <AlertTriangle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const handlePANVerification = async () => {
    setIsVerifying(true);
    
    // Simulate API call
    setTimeout(() => {
      setVerificationResult({
        pan: searchTerm,
        status: 'valid',
        nameMatch: 'ABC Construction Ltd.',
        lastVerified: '2024-01-15',
        verificationMethod: 'auto',
        totalTDSEntries: 25,
        totalTDSAmount: 125000,
        lastTDSEntry: '2024-01-15',
        averageMonthlyTDS: 5000
      });
      setIsVerifying(false);
    }, 2000);
  };

  const handleVendorSearch = (vendorName: string) => {
    setSearchTerm(vendorName);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔍 PAN Verification Interface</h1>
            <p className="text-gray-600 mt-2">Real-time PAN verification and document management</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>PAN Verification</CardTitle>
            <CardDescription>Real-time PAN verification and document management</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">PAN verification content goes here</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default PANVerificationInterface;