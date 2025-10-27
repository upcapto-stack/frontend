'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  User,
  Calendar,
  MessageSquare,
  FileText,
  Bell,
  History,
  Paperclip,
  Send,
  AlertCircle,
  Info
} from 'lucide-react';

interface ApprovalLevel {
  id: number;
  name: string;
  approver: string;
  status: 'completed' | 'current' | 'waiting' | 'not_required';
  approvedAt?: string;
  comments?: string;
  dueDate?: string;
  notificationSent?: string;
}

interface ExpenseDetails {
  id: string;
  expenseNumber: string;
  employee: string;
  department: string;
  amount: string;
  category: string;
  description: string;
  submittedAt: string;
  currentStatus: string;
  currentLevel: number;
}

const ExpenseApprovalWorkflow = () => {
  const [expenseDetails] = useState<ExpenseDetails>({
    id: 'EXP-2024-001',
    expenseNumber: 'EXP-2024-001',
    employee: 'John Doe',
    department: 'IT Department',
    amount: '₹17,700',
    category: 'Office Supplies',
    description: 'Office supplies purchase for Q1 2024',
    submittedAt: '2024-01-15 09:30 AM',
    currentStatus: 'PENDING APPROVAL',
    currentLevel: 2
  });

  const [approvalLevels] = useState<ApprovalLevel[]>([
    {
      id: 1,
      name: 'Department Head',
      approver: 'Sarah Wilson (IT Head)',
      status: 'completed',
      approvedAt: '2024-01-15 10:30 AM',
      comments: 'Approved as per budget allocation'
    },
    {
      id: 2,
      name: 'Finance Manager',
      approver: 'Mike Johnson (Finance Manager)',
      status: 'current',
      dueDate: '2024-01-17 5:00 PM',
      notificationSent: '2024-01-15 10:35 AM'
    },
    {
      id: 3,
      name: 'CFO',
      approver: 'David Brown (CFO)',
      status: 'waiting',
      notificationSent: 'Will be triggered after Level 2 approval'
    },
    {
      id: 4,
      name: 'CEO',
      approver: 'Lisa Chen (CEO)',
      status: 'not_required',
      notificationSent: 'Amount below threshold (₹50,000)'
    },
    {
      id: 5,
      name: 'Board',
      approver: 'Board of Directors',
      status: 'not_required',
      notificationSent: 'Amount below threshold (₹1,00,000)'
    }
  ]);

  const [approvalComment, setApprovalComment] = useState('');
  const [showCommentModal, setShowCommentModal] = useState(false);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'current':
        return <Clock className="h-5 w-5 text-yellow-600" />;
      case 'waiting':
        return <Clock className="h-5 w-5 text-gray-400" />;
      case 'not_required':
        return <Info className="h-5 w-5 text-gray-400" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'current':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'waiting':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'not_required':
        return 'bg-gray-100 text-gray-500 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleApprove = () => {
    console.log('Approving expense:', expenseDetails.id);
    // Handle approval logic here
  };

  const handleReject = () => {
    console.log('Rejecting expense:', expenseDetails.id);
    // Handle rejection logic here
  };

  const handleRequestInfo = () => {
    console.log('Requesting more info for expense:', expenseDetails.id);
    // Handle request info logic here
  };

  const handleAddComment = () => {
    setShowCommentModal(true);
  };

  const handleSubmitComment = () => {
    console.log('Adding comment:', approvalComment);
    setShowCommentModal(false);
    setApprovalComment('');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🔄 Expense Approval Workflow</h1>
            <p className="text-gray-600 mt-2">Multi-level approval system (5 levels)</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        {/* Approval Status Overview */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📊 Approval Status Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Status:</span>
                  <Badge className="bg-yellow-100 text-yellow-800">{expenseDetails.currentStatus}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Level:</span>
                  <span className="font-medium">Level {expenseDetails.currentLevel} - Finance Manager</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Submitted By:</span>
                  <span className="font-medium">{expenseDetails.employee} ({expenseDetails.department})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">{expenseDetails.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium">{expenseDetails.category}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Expense Number:</span>
                  <span className="font-medium">{expenseDetails.expenseNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Submitted At:</span>
                  <span className="font-medium">{expenseDetails.submittedAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Description:</span>
                  <span className="font-medium">{expenseDetails.description}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Approval Levels */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">🎯 Approval Levels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {approvalLevels.map((level, index) => (
              <div key={level.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(level.status)}
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Level {level.id}: {level.name}
                      </h3>
                      <p className="text-sm text-gray-600">{level.approver}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(level.status)}>
                    {level.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                </div>

                {level.status === 'completed' && (
                  <div className="bg-green-50 p-3 rounded-lg space-y-2">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-800">APPROVED</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <span className="text-sm text-green-700">Approved on: {level.approvedAt}</span>
                    </div>
                    {level.comments && (
                      <div className="flex items-start space-x-2">
                        <MessageSquare className="h-4 w-4 text-green-600 mt-0.5" />
                        <span className="text-sm text-green-700">Comments: "{level.comments}"</span>
                      </div>
                    )}
                  </div>
                )}

                {level.status === 'current' && (
                  <div className="bg-yellow-50 p-3 rounded-lg space-y-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm font-medium text-yellow-800">PENDING</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm text-yellow-700">Due: {level.dueDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-yellow-600" />
                      <span className="text-sm text-yellow-700">Notification sent: {level.notificationSent}</span>
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={handleApprove}>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button size="sm" variant="outline" className="border-red-300 text-red-700 hover:bg-red-50" onClick={handleReject}>
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleRequestInfo}>
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Request More Info
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleAddComment}>
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Add Comment
                      </Button>
                    </div>
                  </div>
                )}

                {level.status === 'waiting' && (
                  <div className="bg-gray-50 p-3 rounded-lg space-y-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">WAITING</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600">{level.notificationSent}</span>
                    </div>
                  </div>
                )}

                {level.status === 'not_required' && (
                  <div className="bg-gray-50 p-3 rounded-lg space-y-2">
                    <div className="flex items-center space-x-2">
                      <Info className="h-4 w-4 text-gray-400" />
                      <span className="text-sm font-medium text-gray-500">NOT REQUIRED</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Bell className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-500">{level.notificationSent}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Approval Actions */}
        <Card className="bg-white shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">📋 Approval Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Approve & Forward
              </Button>
              <Button variant="outline" className="border-red-300 text-red-700 hover:bg-red-50">
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </Button>
              <Button variant="outline">
                <AlertCircle className="h-4 w-4 mr-2" />
                Request More Info
              </Button>
              <Button variant="outline" onClick={handleAddComment}>
                <MessageSquare className="h-4 w-4 mr-2" />
                Comment
              </Button>
              <Button variant="outline">
                <Bell className="h-4 w-4 mr-2" />
                Notify Employee
              </Button>
              <Button variant="outline">
                <History className="h-4 w-4 mr-2" />
                View History
              </Button>
              <Button variant="outline">
                <Paperclip className="h-4 w-4 mr-2" />
                View Attachments
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Comment Modal */}
        {showCommentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Comment</h3>
              <textarea
                value={approvalComment}
                onChange={(e) => setApprovalComment(e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your comment..."
              />
              <div className="flex justify-end space-x-3 mt-4">
                <Button variant="outline" onClick={() => setShowCommentModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSubmitComment}>
                  <Send className="h-4 w-4 mr-2" />
                  Submit Comment
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseApprovalWorkflow;
