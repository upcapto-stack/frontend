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

  
  const handleXclassNameh4w4Cancel = () => {
    console.log('<X className="h-4 w-4" />
                    Cancel clicked');
    // TODO: Implement <X className="h-4 w-4" />
                    Cancel functionality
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
                  <Buttonvariant="outline" className="flex items-center gap-2" onClick={handleXclassNameh4w4Cancel}>
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Select from Contacts
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Message
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Template
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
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

  
  const handleUsersclassNameh4w4mr2SelectfromContacts = () => {
    console.log('<Users className="h-4 w-4 mr-2" />
                    Select from Contacts clicked');
    // TODO: Implement <Users className="h-4 w-4 mr-2" />
                    Select from Contacts functionality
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
                  <Button variant="outline" className="flex items-center gap-2">
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Buttonvariant="outline" size="sm" className="w-full justify-start" onClick={handleUsersclassNameh4w4mr2SelectfromContacts}>
                    <Users className="h-4 w-4 mr-2" />
                    Select from Contacts
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Message
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Template
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleEyeclassNameh4w4mr2PreviewMessage = () => {
    console.log('<Eye className="h-4 w-4 mr-2" />
                    Preview Message clicked');
    // TODO: Implement <Eye className="h-4 w-4 mr-2" />
                    Preview Message functionality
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
                  <Button variant="outline" className="flex items-center gap-2">
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Select from Contacts
                  </Button>
                  <Buttonvariant="outline" size="sm" className="w-full justify-start" onClick={handleEyeclassNameh4w4mr2PreviewMessage}>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Message
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Template
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleEditclassNameh4w4mr2EditTemplate = () => {
    console.log('<Edit className="h-4 w-4 mr-2" />
                    Edit Template clicked');
    // TODO: Implement <Edit className="h-4 w-4 mr-2" />
                    Edit Template functionality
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
                  <Button variant="outline" className="flex items-center gap-2">
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Select from Contacts
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Message
                  </Button>
                  <Buttonvariant="outline" size="sm" className="w-full justify-start" onClick={handleEditclassNameh4w4mr2EditTemplate}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Template
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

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

  
  const handleClock3classNameh4w4mr2ScheduleLater = () => {
    console.log('<Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later clicked');
    // TODO: Implement <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later functionality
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
                  <Button variant="outline" className="flex items-center gap-2">
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Templates Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5" />
                  Templates
                </CardTitle>
                <CardDescription>Use pre-built templates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-sm">{template.name}</h4>
                          <p className="text-xs text-gray-500">{template.category}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {template.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.subject}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {template.content}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Select from Contacts
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Eye className="h-4 w-4 mr-2" />
                    Preview Message
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Template
                  </Button>
                  <Buttonvariant="outline" size="sm" className="w-full justify-start" onClick={handleClock3classNameh4w4mr2ScheduleLater}>
                    <Clock3 className="h-4 w-4 mr-2" />
                    Schedule Later
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

                </div>
              </CardContent>
            </Card>

            {/* Message Status */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Message Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">Ready to send</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm">Recipients: {recipients ? 'Selected' : 'Not selected'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm">Content: {content ? 'Ready' : 'Empty'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">Attachments: {attachments.length} files</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
