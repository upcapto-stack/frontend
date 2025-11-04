'use client'

import { useState, useEffect, useRef } from 'react'
import { Link, Plus, Search, Download, RefreshCw, Eye, Edit, Trash2, Camera, QrCode, Barcode, Package, CheckCircle, AlertTriangle, Clock, X, Filter, ArrowRight, Settings, BarChart3, Smartphone, Tablet, Monitor } from 'lucide-react'

interface BarcodeItem {
  id: string
  itemId: string
  itemName: string
  itemCode: string
  barcode: string
  qrCode: string
  type: 'barcode' | 'qr' | 'both'
  status: 'active' | 'inactive' | 'expired'
  createdDate: string
  lastScanned: string
  scanCount: number
  location: string
  warehouse: string
  quantity: number
  unitPrice: number
  category: string
  supplier: string
}

interface ScanResult {
  id: string
  barcode: string
  itemName: string
  itemCode: string
  quantity: number
  location: string
  warehouse: string
  timestamp: string
  action: 'in' | 'out' | 'transfer' | 'count'
  status: 'success' | 'error' | 'warning'
  message: string
}

interface ScanSession {
  id: string
  name: string
  type: 'inventory' | 'receiving' | 'shipping' | 'cycle_count'
  startTime: string
  endTime: string
  totalScans: number
  successfulScans: number
  errorScans: number
  status: 'active' | 'completed' | 'paused'
}

export default function BarcodeScanning() {
  const [items, setItems] = useState<BarcodeItem[]>([])
  const [scanResults, setScanResults] = useState<ScanResult[]>([])
  const [scanSessions, setScanSessions] = useState<ScanSession[]>([])
  const [currentSession, setCurrentSession] = useState<ScanSession | null>(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scanMode, setScanMode] = useState<'camera' | 'manual' | 'file'>('camera')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingItem, setEditingItem] = useState<BarcodeItem | null>(null)
  const [scannedBarcode, setScannedBarcode] = useState('')
  const [scanMessage, setScanMessage] = useState('')
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle')
  
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Mock data
  useEffect(() => {
    const mockItems: BarcodeItem[] = [
      {
        id: '1',
        itemId: 'ITEM001',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        barcode: '1234567890123',
        qrCode: 'QR-ITEM001-2024',
        type: 'both',
        status: 'active',
        createdDate: '2024-01-01',
        lastScanned: '2024-01-15T10:30:00Z',
        scanCount: 45,
        location: 'Zone A - Aisle 1',
        warehouse: 'Main Warehouse',
        quantity: 10,
        unitPrice: 50000,
        category: 'Electronics',
        supplier: 'Tech Solutions Ltd'
      },
      {
        id: '2',
        itemId: 'ITEM002',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        barcode: '2345678901234',
        qrCode: 'QR-ITEM002-2024',
        type: 'barcode',
        status: 'active',
        createdDate: '2024-01-02',
        lastScanned: '2024-01-15T14:20:00Z',
        scanCount: 32,
        location: 'Zone B - Aisle 2',
        warehouse: 'Main Warehouse',
        quantity: 25,
        unitPrice: 5000,
        category: 'Furniture',
        supplier: 'Office Depot'
      },
      {
        id: '3',
        itemId: 'ITEM003',
        itemName: 'Printer HP LaserJet',
        itemCode: 'PR-HP-LJ001',
        barcode: '3456789012345',
        qrCode: 'QR-ITEM003-2024',
        type: 'qr',
        status: 'active',
        createdDate: '2024-01-03',
        lastScanned: '2024-01-15T16:45:00Z',
        scanCount: 18,
        location: 'Zone C - Aisle 3',
        warehouse: 'Main Warehouse',
        quantity: 8,
        unitPrice: 15000,
        category: 'Electronics',
        supplier: 'Global Electronics'
      }
    ]
    setItems(mockItems)

    const mockScanResults: ScanResult[] = [
      {
        id: '1',
        barcode: '1234567890123',
        itemName: 'Laptop Dell XPS 13',
        itemCode: 'LP-DELL-XPS13',
        quantity: 1,
        location: 'Zone A - Aisle 1',
        warehouse: 'Main Warehouse',
        timestamp: '2024-01-15T10:30:00Z',
        action: 'in',
        status: 'success',
        message: 'Item received successfully'
      },
      {
        id: '2',
        barcode: '2345678901234',
        itemName: 'Office Chair',
        itemCode: 'OC-CHAIR-001',
        quantity: 2,
        location: 'Zone B - Aisle 2',
        warehouse: 'Main Warehouse',
        timestamp: '2024-01-15T14:20:00Z',
        action: 'out',
        status: 'success',
        message: 'Item shipped successfully'
      }
    ]
    setScanResults(mockScanResults)

    const mockSessions: ScanSession[] = [
      {
        id: '1',
        name: 'Inventory Count - Zone A',
        type: 'cycle_count',
        startTime: '2024-01-15T09:00:00Z',
        endTime: '2024-01-15T17:00:00Z',
        totalScans: 150,
        successfulScans: 145,
        errorScans: 5,
        status: 'completed'
      },
      {
        id: '2',
        name: 'Receiving Session - PO-2024-001',
        type: 'receiving',
        startTime: '2024-01-15T10:00:00Z',
        endTime: '2024-01-15T12:00:00Z',
        totalScans: 75,
        successfulScans: 75,
        errorScans: 0,
        status: 'completed'
      }
    ]
    setScanSessions(mockSessions)
  }, [])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsRefreshing(false)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
  }

  const handleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedItems.length === items.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(items.map(item => item.id))
    }
  }

  const handleDeleteItem = (id: string) => {
    if (confirm('Are you sure you want to delete this barcode item?')) {
      setItems(prev => prev.filter(item => item.id !== id))
    }
  }

  const handleEditItem = (item: BarcodeItem) => {
    setEditingItem(item)
    setShowAddForm(true)
  }

  const startScanning = () => {
    setIsScanning(true)
    setScanStatus('scanning')
    setScanMessage('Position barcode in front of camera')
    
    // Simulate camera access
    if (videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream
          }
        })
        .catch(err => {
          console.error('Camera access denied:', err)
          setScanMessage('Camera access denied. Please use manual input.')
          setScanMode('manual')
        })
    }
  }

  const stopScanning = () => {
    setIsScanning(false)
    setScanStatus('idle')
    setScanMessage('')
    
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
    }
  }

  const handleManualScan = () => {
    if (scannedBarcode.trim()) {
      const item = items.find(i => i.barcode === scannedBarcode || i.qrCode === scannedBarcode)
      
      if (item) {
        setScanStatus('success')
        setScanMessage(`Scanned: ${item.itemName}`)
        
        // Add to scan results
        const newResult: ScanResult = {
          id: Date.now().toString(),
          barcode: scannedBarcode,
          itemName: item.itemName,
          itemCode: item.itemCode,
          quantity: 1,
          location: item.location,
          warehouse: item.warehouse,
          timestamp: new Date().toISOString(),
          action: 'in',
          status: 'success',
          message: 'Item scanned successfully'
        }
        setScanResults(prev => [newResult, ...prev])
        
        // Update item scan count
        setItems(prev => prev.map(i => 
          i.id === item.id 
            ? { ...i, scanCount: i.scanCount + 1, lastScanned: new Date().toISOString() }
            : i
        ))
      } else {
        setScanStatus('error')
        setScanMessage('Barcode not found in database')
      }
      
      setScannedBarcode('')
    }
  }

  const startNewSession = () => {
    const newSession: ScanSession = {
      id: Date.now().toString(),
      name: `Scan Session ${new Date().toLocaleDateString()}`,
      type: 'inventory',
      startTime: new Date().toISOString(),
      endTime: '',
      totalScans: 0,
      successfulScans: 0,
      errorScans: 0,
      status: 'active'
    }
    setCurrentSession(newSession)
    setScanSessions(prev => [newSession, ...prev])
  }

  const endCurrentSession = () => {
    if (currentSession) {
      const updatedSession = {
        ...currentSession,
        endTime: new Date().toISOString(),
        status: 'completed' as const
      }
      setScanSessions(prev => prev.map(s => s.id === currentSession.id ? updatedSession : s))
      setCurrentSession(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800'
      case 'expired':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'inactive':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'expired':
        return <X className="w-4 h-4 text-red-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'barcode':
        return <Barcode className="w-4 h-4 text-blue-500" />
      case 'qr':
        return <QrCode className="w-4 h-4 text-green-500" />
      case 'both':
        return <Package className="w-4 h-4 text-purple-500" />
      default:
        return <Package className="w-4 h-4 text-gray-500" />
    }
  }

  const getScanStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800'
      case 'error':
        return 'bg-red-100 text-red-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const filteredItems = items.filter(item => {
    return item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.itemCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.barcode.includes(searchTerm) ||
           item.qrCode.toLowerCase().includes(searchTerm.toLowerCase())
  })

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center shadow-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Barcode Scanning</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Scan and manage inventory with barcodes</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Barcode</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Items</p>
                <p className="text-2xl font-bold text-gray-900">{items.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Items</p>
                <p className="text-2xl font-bold text-green-600">{items.filter(i => i.status === 'active').length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Scans</p>
                <p className="text-2xl font-bold text-purple-600">{items.reduce((sum, i) => sum + i.scanCount, 0)}</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Scan Sessions</p>
                <p className="text-2xl font-bold text-orange-600">{scanSessions.length}</p>
              </div>
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Scanning Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Scanner */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <h2 className="text-lg font-semibold text-gray-900">Barcode Scanner</h2>
            </div>
            <div className="p-6">
              {!isScanning ? (
                <div className="text-center">
                  <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-16 h-16 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Scan</h3>
                  <p className="text-sm text-gray-600 mb-6">Choose your scanning method</p>
                  
                  <div className="space-y-3">
                    <button
                      onClick={startScanning}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Camera className="w-5 h-5" />
                      Use Camera
                    </button>
                    
                    <button
                      onClick={() => setScanMode('manual')}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Barcode className="w-5 h-5" />
                      Manual Input
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative bg-black rounded-lg overflow-hidden">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 border-2 border-blue-500 rounded-lg pointer-events-none">
                      <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-blue-500 rounded-tl"></div>
                      <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-blue-500 rounded-tr"></div>
                      <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-blue-500 rounded-bl"></div>
                      <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-blue-500 rounded-br"></div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Position barcode within the frame</p>
                    <button
                      onClick={stopScanning}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      Stop Scanning
                    </button>
                  </div>
                </div>
              )}
              
              {/* Manual Input */}
              {scanMode === 'manual' && (
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Enter Barcode/QR Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={scannedBarcode}
                        onChange={(e) => setScannedBarcode(e.target.value)}
                        placeholder="Scan or enter barcode"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyPress={(e) => e.key === 'Enter' && handleManualScan()}
                      />
                      <button
                        onClick={handleManualScan}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Scan
                      </button>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Scan Status */}
              {scanMessage && (
                <div className={`mt-4 p-3 rounded-lg ${
                  scanStatus === 'success' ? 'bg-green-50 text-green-800' :
                  scanStatus === 'error' ? 'bg-red-50 text-red-800' :
                  'bg-blue-50 text-blue-800'
                }`}>
                  <div className="flex items-center gap-2">
                    {scanStatus === 'success' && <CheckCircle className="w-4 h-4" />}
                    {scanStatus === 'error' && <AlertTriangle className="w-4 h-4" />}
                    {scanStatus === 'scanning' && <Clock className="w-4 h-4" />}
                    <span className="text-sm font-medium">{scanMessage}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Scan Session */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <h2 className="text-lg font-semibold text-gray-900">Scan Session</h2>
            </div>
            <div className="p-6">
              {!currentSession ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No Active Session</h3>
                  <p className="text-sm text-gray-600 mb-6">Start a new scanning session</p>
                  <button
                    onClick={startNewSession}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Start Session
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">{currentSession.name}</h3>
                    <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                      Active
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{currentSession.totalScans}</div>
                      <div className="text-sm text-gray-600">Total Scans</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{currentSession.successfulScans}</div>
                      <div className="text-sm text-gray-600">Successful</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={endCurrentSession}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      End Session
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                      Pause
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recent Scan Results */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <h2 className="text-lg font-semibold text-gray-900">Recent Scan Results</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {scanResults.slice(0, 5).map((result) => (
                <div key={result.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Barcode className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{result.itemName}</div>
                      <div className="text-sm text-gray-500">{result.barcode}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getScanStatusColor(result.status)}`}>
                      {result.status.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500">{formatDate(result.timestamp)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Barcode Items List */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="px-6 py-4 border-b border-gray-200/20">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Barcode Items</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search items..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Items Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      <input
                        type="checkbox"
                        checked={selectedItems.length === items.length}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Barcode</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scans</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Scanned</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200/20">
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={selectedItems.includes(item.id)}
                          onChange={() => handleSelectItem(item.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{item.itemName}</div>
                          <div className="text-sm text-gray-500">{item.itemCode}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm text-gray-900">{item.barcode}</div>
                          <div className="text-sm text-gray-500">{item.qrCode}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(item.type)}
                          <span className="text-sm text-gray-900">{item.type.toUpperCase()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(item.status)}
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(item.status)}`}>
                            {item.status.toUpperCase()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.scanCount}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{formatDate(item.lastScanned)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50" title="View">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleEditItem(item)}
                            className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50" 
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50" 
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bulk Actions */}
            {selectedItems.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-blue-900">
                    {selectedItems.length} items selected
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors">
                      Export
                    </button>
                    <button className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors">
                      Update
                    </button>
                    <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700 transition-colors">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing 1-{filteredItems.length} of {items.length} items
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                <button className="px-3 py-2 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">2</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">3</button>
                <button className="px-3 py-2 text-gray-500 hover:text-gray-700">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Add/Edit Barcode Form */}
        {showAddForm && (
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200/20">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">
                  {editingItem ? 'Edit Barcode Item' : 'Add New Barcode Item'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingItem(null)
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Item <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select Item</option>
                    <option value="ITEM001">Laptop Dell XPS 13</option>
                    <option value="ITEM002">Office Chair</option>
                    <option value="ITEM003">Printer HP LaserJet</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Barcode <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    defaultValue={editingItem?.barcode || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter barcode"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">QR Code</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.qrCode || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter QR code"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                  <select 
                    defaultValue={editingItem?.type || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select Type</option>
                    <option value="barcode">Barcode Only</option>
                    <option value="qr">QR Code Only</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select 
                    defaultValue={editingItem?.status || 'active'}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="expired">Expired</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    defaultValue={editingItem?.location || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter location"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowAddForm(false)
                    setEditingItem(null)
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  {editingItem ? 'Update Item' : 'Add Item'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}