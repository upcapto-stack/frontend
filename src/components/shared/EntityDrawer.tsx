'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Save, Edit, Trash2, Download, Share } from 'lucide-react';

interface EntityDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onSave?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  onExport?: () => void;
  onShare?: () => void;
  loading?: boolean;
  editable?: boolean;
  deletable?: boolean;
  exportable?: boolean;
  shareable?: boolean;
}

export function EntityDrawer({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  onSave,
  onEdit,
  onDelete,
  onExport,
  onShare,
  loading = false,
  editable = true,
  deletable = true,
  exportable = false,
  shareable = false
}: EntityDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="absolute right-0 top-0 h-full w-full max-w-2xl bg-white shadow-xl transform transition-transform">
        <div className="flex flex-col h-full">
          {/* Header */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">{title}</CardTitle>
                {subtitle && (
                  <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {shareable && onShare && (
                  <Button variant="ghost" size="sm" onClick={onShare}>
                    <Share className="h-4 w-4" />
                  </Button>
                )}
                {exportable && onExport && (
                  <Button variant="ghost" size="sm" onClick={onExport}>
                    <Download className="h-4 w-4" />
                  </Button>
                )}
                {editable && onEdit && (
                  <Button variant="ghost" size="sm" onClick={onEdit}>
                    <Edit className="h-4 w-4" />
                  </Button>
                )}
                {deletable && onDelete && (
                  <Button variant="ghost" size="sm" onClick={onDelete}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={onClose}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Content */}
          <CardContent className="flex-1 overflow-y-auto p-6">
            {loading ? (
              <div className="flex items-center justify-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              children
            )}
          </CardContent>

          {/* Footer */}
          {(onSave || onEdit || onDelete) && (
            <div className="border-t p-4">
              <div className="flex items-center justify-end gap-2">
                <Button variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                {onSave && (
                  <Button onClick={onSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
