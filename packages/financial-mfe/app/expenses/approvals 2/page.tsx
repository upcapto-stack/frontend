'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import BackButton from '@/components/ui/back-button';
import { 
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
  Info,
  DollarSign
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

export default function ExpenseApprovalWorkflow() {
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
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'current':
        return <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />;
      case 'waiting':
        return <Clock className="h-5 w-5 text-gray-400 dark:text-gray-500" />;
      case 'not_required':
        return <Info className="h-5 w-5 text-gray-400 dark:text-gray-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700';
      case 'current':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-700';
      case 'waiting':
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
      case 'not_required':
        return 'bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-500 dark:border-gray-700';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600';
    }
  };

  const handleApprove = () => {
    console.log('Approving expense:', expenseDetails.id);
    alert('Expense approved successfully!');
  };

  const handleReject = () => {
    console.log('Rejecting expense:', expenseDetails.id);
    alert('Expense rejected.');
  };

  const handleRequestInfo = () => {
    console.log('Requesting more info for expense:', expenseDetails.id);
    alert('Information request sent.');
  };

  const handleAddComment = () => {
    setShowCommentModal(true);
  };

  const handleSubmitComment = () => {
    console.log('Adding comment:', approvalComment);
    setShowCommentModal(false);
    setApprovalComment('');
    alert('Comment added successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {/* Header */}
        <div className="mb-4 sm:mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <BackButton href="/expenses" label="Back to Expenses" />
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                  <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-blue-600 dark:text-blue-400" />
                  Expense Approval
                </h1>
              </div>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button 
                variant="outline"
                onClick={handleAddComment}
                className="flex-1 sm:flex-initial bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                <span className="text-sm sm:text-base">Add Comment</span>
              </Button>
            </div>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300">
            Review and approve expense submissions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Expense Details */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Expense Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Expense Number</label>
                    <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mt-1">{expenseDetails.expenseNumber}</p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Amount</label>
                    <p className="text-sm sm:text-base font-semibold text-green-600 dark:text-green-400 mt-1">{expenseDetails.amount}</p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Employee</label>
                    <p className="text-sm sm:text-base text-gray-900 dark:text-white mt-1">{expenseDetails.employee}</p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Department</label>
                    <p className="text-sm sm:text-base text-gray-900 dark:text-white mt-1">{expenseDetails.department}</p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Category</label>
                    <p className="text-sm sm:text-base text-gray-900 dark:text-white mt-1">{expenseDetails.category}</p>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Submitted At</label>
                    <p className="text-sm sm:text-base text-gray-900 dark:text-white mt-1">{expenseDetails.submittedAt}</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Description</label>
                  <p className="text-sm sm:text-base text-gray-900 dark:text-white mt-1">{expenseDetails.description}</p>
                </div>
              </CardContent>
            </Card>

            {/* Approval Workflow */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Approval Workflow</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {approvalLevels.map((level, idx) => (
                    <div
                      key={level.id}
                      className={`p-3 sm:p-4 border-2 rounded-lg ${getStatusColor(level.status)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="mt-1">
                            {getStatusIcon(level.status)}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-1">
                              {level.name}
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {level.approver}
                            </p>
                            {level.status === 'completed' && level.approvedAt && (
                              <p className="text-xs text-gray-500 dark:text-gray-500">
                                Approved: {level.approvedAt}
                              </p>
                            )}
                            {level.status === 'current' && level.dueDate && (
                              <p className="text-xs text-yellow-600 dark:text-yellow-400">
                                Due: {level.dueDate}
                              </p>
                            )}
                            {level.comments && (
                              <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 mt-2 italic">
                                "{level.comments}"
                              </p>
                            )}
                          </div>
                        </div>
                        <Badge className={getStatusColor(level.status)}>
                          <span className="text-xs capitalize">{level.status.replace('_', ' ')}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Panel */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg sticky top-4">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={handleApprove}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm sm:text-base">Approve</span>
                </Button>
                <Button
                  onClick={handleReject}
                  variant="outline"
                  className="w-full bg-white dark:bg-gray-700 border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm sm:text-base">Reject</span>
                </Button>
                <Button
                  onClick={handleRequestInfo}
                  variant="outline"
                  className="w-full bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600"
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <span className="text-sm sm:text-base">Request Info</span>
                </Button>
              </CardContent>
            </Card>

            {showCommentModal && (
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-sm dark:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-base sm:text-lg text-gray-900 dark:text-white">Add Comment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Textarea
                    value={approvalComment}
                    onChange={(e) => setApprovalComment(e.target.value)}
                    placeholder="Enter your comment..."
                    className="bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={handleSubmitComment}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Submit
                    </Button>
                    <Button
                      onClick={() => setShowCommentModal(false)}
                      variant="outline"
                      className="flex-1 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-900 dark:text-white"
                    >
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}