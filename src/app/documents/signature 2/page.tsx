'use client';

import React, { useState } from 'react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Edit,
  FileText,
  User,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Plus,
  X,
  Save,
  Send,
  Eye,
  Settings,
  Clock,
  Mail,
  Phone,
  Shield,
  Camera,
  Pen,
  Type,
  Upload,
  Smartphone,
  Key,
  IdCard
} from 'lucide-react';

export default function ESignatureWorkflowPage() {
  const [document, setDocument] = useState({
    name: 'Employment Contract - John Doe',
    signers: [
      { name: 'John Doe', email: 'john@email.com', role: 'Employee' },
      { name: 'HR Manager', email: 'hr@company.com', role: 'HR Manager' }
    ],
    deadline: '2024-01-25',
    priority: 'High',
    status: 'Pending'
  });

  const [signatureFields, setSignatureFields] = useState([
    { id: 1, type: 'signature', signer: 'John Doe', x: 100, y: 200, width: 200, height: 50 },
    { id: 2, type: 'signature', signer: 'HR Manager', x: 100, y: 400, width: 200, height: 50 },
    { id: 3, type: 'date', signer: 'John Doe', x: 100, y: 300, width: 150, height: 30 },
    { id: 4, type: 'initial', signer: 'HR Manager', x: 100, y: 500, width: 100, height: 30 }
  ]);

  const [signatureMethod, setSignatureMethod] = useState('draw');
  const [authenticationMethod, setAuthenticationMethod] = useState('email');

  const signatureMethods = [
    {
      id: 'draw',
      title: 'Draw',
      description: 'Draw signature with mouse or touch',
      icon: Pen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'type',
      title: 'Type',
      description: 'Type signature text',
      icon: Type,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'upload',
      title: 'Upload',
      description: 'Upload signature image',
      icon: Upload,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      id: 'mobile',
      title: 'Mobile',
      description: 'Sign on mobile device',
      icon: Smartphone,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20'
    }
  ];

  const authenticationMethods = [
    {
      id: 'email',
      title: 'Email',
      description: 'Email verification',
      icon: Mail,
      color: 'text-blue-600'
    },
    {
      id: 'sms',
      title: 'SMS',
      description: 'SMS verification',
      icon: Phone,
      color: 'text-green-600'
    },
    {
      id: 'password',
      title: 'Password',
      description: 'Password verification',
      icon: Key,
      color: 'text-purple-600'
    },
    {
      id: 'id',
      title: 'ID Verification',
      description: 'Identity verification',
      icon: IdCard,
      color: 'text-orange-600'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Pending':
        return <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">⏳ Pending</Badge>;
      case 'In Progress':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">🔄 In Progress</Badge>;
      case 'Completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">✅ Completed</Badge>;
      case 'Expired':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">❌ Expired</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">🔴 High</Badge>;
      case 'Medium':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">🟡 Medium</Badge>;
      case 'Low':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">🟢 Low</Badge>;
      default:
        return <Badge variant="secondary">{priority}</Badge>;
    }
  };

  const addSignatureField = () => {
    const newField = {
      id: signatureFields.length + 1,
      type: 'signature',
      signer: 'John Doe',
      x: 100,
      y: 100 + (signatureFields.length * 100),
      width: 200,
      height: 50
    };
    setSignatureFields([...signatureFields, newField]);
  };

  const removeSignatureField = (id: number) => {
    setSignatureFields(signatureFields.filter(field => field.id !== id));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">✍️ E-Signature Workflow</h1>
            <p className="text-gray-600 dark:text-gray-400">Create and manage signature workflows</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
          </div>
        </div>

        {/* Signature Setup */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Signature Setup
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Document
                  </label>
                  <div className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <span className="font-medium text-gray-900 dark:text-white">{document.name}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Signers
                  </label>
                  <div className="space-y-2">
                    {document.signers.map((signer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <User className="h-5 w-5 text-gray-500" />
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{signer.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{signer.email}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{signer.role}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="mt-2">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Signer
                  </Button>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Deadline
                  </label>
                  <div className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <span className="font-medium text-gray-900 dark:text-white">{document.deadline}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Priority
                  </label>
                  <div className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-gray-500" />
                    {getPriorityBadge(document.priority)}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Status
                  </label>
                  <div className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <Clock className="h-5 w-5 text-gray-500" />
                    {getStatusBadge(document.status)}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Signature Fields */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <Edit className="h-5 w-5 mr-2" />
                Signature Fields
              </div>
              <Button onClick={addSignatureField} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Field
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative bg-gray-50 dark:bg-gray-800 rounded-lg p-8 min-h-[400px]">
              {/* Document Preview with Signature Fields */}
              <div className="relative bg-white dark:bg-gray-900 rounded-lg shadow-sm border-2 border-dashed border-gray-300 dark:border-gray-600 min-h-[300px]">
                <div className="p-4">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                    {document.name}
                  </h3>
                  <div className="space-y-4">
                    <p className="text-gray-600 dark:text-gray-400">
                      This is a sample document preview. Signature fields are highlighted below.
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                  </div>
                </div>
                
                {/* Signature Fields Overlay */}
                {signatureFields.map((field) => (
                  <div
                    key={field.id}
                    className="absolute border-2 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center cursor-move"
                    style={{
                      left: field.x,
                      top: field.y,
                      width: field.width,
                      height: field.height
                    }}
                  >
                    <div className="text-center">
                      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                        {field.type === 'signature' ? 'Signature' : field.type === 'date' ? 'Date' : 'Initial'}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {field.signer}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSignatureField(field.id)}
                      className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-500 hover:bg-red-600 text-white rounded-full"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
              
              {/* Field Controls */}
              <div className="mt-4 flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Field
                </Button>
                <Button variant="outline" size="sm">
                  <X className="h-4 w-4 mr-2" />
                  Remove Field
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Move Field
                </Button>
                <Button variant="outline" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Resize Field
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Signature Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Edit className="h-5 w-5 mr-2" />
              Signature Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Signature Method
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {signatureMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSignatureMethod(method.id)}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                          signatureMethod === method.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`p-3 rounded-full ${method.bgColor}`}>
                            <Icon className={`h-6 w-6 ${method.color}`} />
                          </div>
                          <div className="text-center">
                            <p className="font-medium text-gray-900 dark:text-white text-sm">{method.title}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{method.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                  Authentication
                </h3>
                <div className="space-y-3">
                  {authenticationMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setAuthenticationMethod(method.id)}
                        className={`w-full p-3 rounded-lg border-2 transition-all duration-200 ${
                          authenticationMethod === method.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className={`h-5 w-5 ${method.color}`} />
                          <div className="text-left">
                            <p className="font-medium text-gray-900 dark:text-white">{method.title}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{method.description}</p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Send for Signature */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {signatureFields.length} signature fields configured
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {document.signers.length} signers added
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-orange-600" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Deadline: {document.deadline}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline">
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <Send className="h-4 w-4 mr-2" />
                  Send for Signature
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
