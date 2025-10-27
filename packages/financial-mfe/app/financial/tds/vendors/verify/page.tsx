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
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Verification
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* PAN Verification Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>📋 PAN Verification Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="vendorName">Vendor Name</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="vendorName"
                      placeholder="ABC Construction Ltd."
                      onChange={(e) => handleVendorSearch(e.target.value)}
                    />
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div>
                  <Label htmlFor="pan">PAN Number</Label>
                  <div className="flex space-x-2">
                    <Input 
                      id="pan"
                      placeholder="ABCDE1234F"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value.toUpperCase())}
                      className="uppercase"
                    />
                    <Button 
                      onClick={handlePANVerification}
                      disabled={isVerifying}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      {isVerifying ? (
                        <Clock className="h-4 w-4 animate-spin" />
                      ) : (
                        <CheckCircle className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>

              {verificationResult && (
                <div className="space-y-4">
                  {/* Verification Results */}
                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-2 mb-4">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <h3 className="text-lg font-semibold text-green-800">PAN Verification Results</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-gray-600">PAN Status</div>
                          <div className="font-semibold text-green-800">Valid</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Name Match</div>
                          <div className="font-semibold">{verificationResult.nameMatch}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Status</div>
                          <div className="font-semibold">Active</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Last Verified</div>
                          <div className="font-semibold">{verificationResult.lastVerified}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* PAN Usage Statistics */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <TrendingUp className="h-5 w-5 mr-2" />
                        📊 PAN Usage Statistics
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Total TDS Entries</div>
                            <div className="text-2xl font-bold text-blue-600">{verificationResult.totalTDSEntries}</div>
                          </div>
                          <FileText className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Total TDS Amount</div>
                            <div className="text-2xl font-bold text-green-600">{formatCurrency(verificationResult.totalTDSAmount)}</div>
                          </div>
                          <CreditCard className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Last TDS Entry</div>
                            <div className="text-lg font-bold text-purple-600">{verificationResult.lastTDSEntry}</div>
                          </div>
                          <Calendar className="h-8 w-8 text-purple-600" />
                        </div>
                        <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                          <div>
                            <div className="text-sm text-gray-600">Average Monthly TDS</div>
                            <div className="text-lg font-bold text-orange-600">{formatCurrency(verificationResult.averageMonthlyTDS)}</div>
                          </div>
                          <TrendingUp className="h-8 w-8 text-orange-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Document Management */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                📄 PAN History & Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div key={doc.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-sm">{doc.type}</div>
                      <Badge className={getStatusColor(doc.status)}>
                        {getStatusIcon(doc.status)}
                        <span className="ml-1 capitalize">{doc.status}</span>
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-500 mb-2">
                      {doc.fileName} ({doc.fileSize})
                    </div>
                    <div className="text-xs text-gray-500 mb-2">
                      Uploaded: {doc.uploadDate}
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload New Document
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Shield className="h-4 w-4 mr-2" />
                  Verify All Documents
                </Button>
                <Button variant="outline" size="sm" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Download All
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Buttons */}
      {verificationResult && (
        <div className="mt-8 flex flex-wrap gap-4">
          <Button className="bg-green-600 hover:bg-green-700">
            <CheckCircle className="h-4 w-4 mr-2" />
            Save Verification
          </Button>
          <Button variant="outline">
            <Shield className="h-4 w-4 mr-2" />
            Mark as Verified
          </Button>
          <Button variant="outline">
            <AlertCircle className="h-4 w-4 mr-2" />
            Request Re-verification
          </Button>
          <Button variant="outline">
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default PANVerificationInterface;
