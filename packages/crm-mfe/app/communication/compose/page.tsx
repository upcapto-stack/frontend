'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mail, MessageSquare, Bell, Phone, Send, Save, X, 
  Upload, Paperclip, Calendar, Clock, Users, Star,
  AlertCircle, CheckCircle, Clock3, Eye, Edit
} from 'lucide-react';

export default function MessageComposer() {
  const [messageType, setMessageType] = useState('email');
  const [recipients, setRecipients] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState('normal');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');

  const messageTypes = [
    { value: 'email', label: 'Email', icon: Mail },
    { value: 'sms', label: 'SMS', icon: MessageSquare },
    { value: 'notification', label: 'Notification', icon: Bell },
    { value: 'call', label: 'Call', icon: Phone }
  ];

  const priorities = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800' },
    { value: 'normal', label: 'Normal', color: 'bg-blue-100 text-blue-800' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800' },
    { value: 'urgent', label: 'Urgent', color: 'bg-red-200 text-red-900' }
  ];

  const templates = [
    {
      id: 'TEMP-001',
      name: 'Welcome Email',
      type: 'Email',
      category: 'Onboarding',
      subject: 'Welcome to our platform!',
      content: 'Dear {{name}}, welcome to our platform! We are excited to have you on board.'
    },
    {
      id: 'TEMP-002',
      name: 'Order Confirmation',
      type: 'Email',
      category: 'Order',
      subject: 'Order Confirmation - {{order_id}}',
      content: 'Thank you for your order! Your order {{order_id}} has been confirmed.'
    },
    {
      id: 'TEMP-003',
      name: 'Payment Reminder',
      type: 'SMS',
      category: 'Payment',
      subject: 'Payment Reminder',
      content: 'Hi {{name}}, this is a friendly reminder that your payment of {{amount}} is due on {{due_date}}.'
    },
    {
      id: 'TEMP-004',
      name: 'Appointment Reminder',
      type: 'SMS',
      category: 'Appointment',
      subject: 'Appointment Reminder',
      content: 'Reminder: You have an appointment scheduled for {{date}} at {{time}}.'
    },
    {
      id: 'TEMP-005',
      name: 'System Alert',
      type: 'Notification',
      category: 'System',
      subject: 'System Alert',
      content: 'System alert: {{alert_message}} Please take necessary action.'
    }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setAttachments(prev => [...prev, ...files]);
  };

  const removeAttachment = (index: number) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleTemplateSelect = (template: any) => {
    setSubject(template.subject);
    setContent(template.content);
  };

  const handleSend = () => {
    // Handle send logic
    console.log('Sending message:', {
      type: messageType,
      recipients,
      cc,
      bcc,
      subject,
      content,
      priority,
      attachments,
      scheduleDate,
      scheduleTime
    });
  };

  const handleSaveDraft = () => {
    // Handle save draft logic
    console.log('Saving draft');
  };

  const handleSchedule = () => {
    // Handle schedule logic
    console.log('Scheduling message');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">📧 Message Composer</h1>
          <p className="text-gray-600">Compose and send messages, emails, SMS, and notifications</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Composer */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Compose Message</CardTitle>
                <CardDescription>Create and send your message</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Message Type Selection */}
                <div>
                  <label className="block text-sm font-medium mb-3">Message Type</label>
                  <div className="flex gap-2">
                    {messageTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <Button
                          key={type.value}
                          variant={messageType === type.value ? 'default' : 'outline'}
                          onClick={() => setMessageType(type.value)}
                          className="flex items-center gap-2"
                        >
                          <Icon className="h-4 w-4" />
                          {type.label}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Recipients */}
                <div>
                  <label className="block text-sm font-medium mb-2">Recipients</label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">To</label>
                      <Input
                        placeholder="Select recipients"
                        value={recipients}
                        onChange={(e) => setRecipients(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">CC</label>
                      <Input
                        placeholder="Select CC"
                        value={cc}
                        onChange={(e) => setCc(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">BCC</label>
                      <Input
                        placeholder="Select BCC"
                        value={bcc}
                        onChange={(e) => setBcc(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Message Details */}
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Subject</label>
                      <Input
                        placeholder="Enter subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Priority</label>
                      <Select value={priority} onValueChange={setPriority}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {priorities.map((priority) => (
                            <SelectItem key={priority.value} value={priority.value}>
                              <div className="flex items-center gap-2">
                                <Badge className={priority.color}>
                                  {priority.label}
                                </Badge>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Content</label>
                    <Textarea
                      placeholder="Enter message content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      rows={8}
                      className="resize-none"
                    />
                  </div>

                  {/* Attachments */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Attachments</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <div className="text-center">
                        <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600 mb-2">Upload files or drag and drop</p>
                        <input
                          type="file"
                          multiple
                          onChange={handleFileUpload}
                          className="hidden"
                          id="file-upload"
                        />
                        <label
                          htmlFor="file-upload"
                          className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
                        >
                          Choose Files
                        </label>
                      </div>
                    </div>
                    
                    {/* Attachment List */}
                    {attachments.length > 0 && (
                      <div className="mt-4 space-y-2">
                        {attachments.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <div className="flex items-center gap-2">
                              <Paperclip className="h-4 w-4 text-gray-500" />
                              <span className="text-sm">{file.name}</span>
                              <span className="text-xs text-gray-500">
                                ({(file.size / 1024).toFixed(1)} KB)
                              </span>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeAttachment(index)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Scheduling */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Scheduling</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Schedule Date</label>
                        <Input
                          type="date"
                          value={scheduleDate}
                          onChange={(e) => setScheduleDate(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-500 mb-1">Schedule Time</label>
                        <Input
                          type="time"
                          value={scheduleTime}
                          onChange={(e) => setScheduleTime(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t">
                  <Button onClick={handleSend} className="flex items-center gap-2">
                    <Send className="h-4 w-4" />
                    Send Now
                  </Button>
                  <Button variant="outline" onClick={handleSchedule} className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Schedule
                  </Button>
                  <Button variant="outline" onClick={handleSaveDraft} className="flex items-center gap-2">
                    <Save className="h-4 w-4" />
                    Save Draft
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
