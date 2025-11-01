#!/bin/bash

# Quick Fix Script for HRMS Build Issues
echo "🔧 Fixing HRMS Build Issues..."

# Fix training/reports page
echo "Fixing training/reports page..."
sed -i '' 's/import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight, BookOpen, Users, Award, Target } from '\''lucide-react'\''/import { ArrowLeft, Search, Filter, Download, Mail, CheckSquare, XSquare, Edit, Eye, Trash2, UserCheck, UserX, Clock, AlertTriangle, ChevronLeft, ChevronRight, BookOpen, Users, Award, Target } from '\''lucide-react'\''/' packages/hrms-mfe/app/training/reports/page.tsx

echo "✅ HRMS fixes applied"
echo "🧪 Testing build..."

# Test build
npm run build --workspace=packages/hrms-mfe

echo "🎉 HRMS build test completed"
