'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Badge } from '../../../components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import Timeline from '../../../components/shared/Timeline'
import { Wallet,
  Star,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Gift,
  CreditCard,
  Plus,
  Download,
  Award,
  Sparkles,
  Check,
  Eye,
  Activity,
  Eye as EyeIcon,
  Plus as PlusIcon,
  Download as DownloadIcon,
  Activity as ActivityIcon,
  Star as StarIcon,
  Award as AwardIcon,
  Wallet as WalletIcon,
  CreditCard as CreditCardIcon,
  Check as CheckIcon,
  ArrowUp,
  ArrowDown} from 'lucide-react'

export default function CustomerWalletPage() {
  const [activeTab, setActiveTab] = useState('overview')

  const walletData = {
    balance: 2500,
    points: 12340,
    tier: 'Gold',
    tierProgress: 65,
    nextTierPoints: 20000,
    lifetimeEarnings: 45670,
    lifetimeRedeemed: 33330,
    rank: 234
  }

  const timelineEvents = [
    {
      id: '1',
      type: 'success' as const,
      title: 'Points earned from purchase',
      description: 'Order #ORD-001234 • +500 points',
      timestamp: '2 hours ago',
      user: 'Rajesh Kumar',
      icon: 'plus' as const
    },
    {
      id: '2',
      type: 'info' as const,
      title: 'Points redeemed',
      description: '10% discount applied • -200 points',
      timestamp: '1 day ago',
      icon: 'dollar' as const
    },
    {
      id: '3',
      type: 'success' as const,
      title: 'Birthday bonus',
      description: 'Happy birthday! • +1000 points',
      timestamp: '3 days ago',
      icon: 'plus' as const
    },
    {
      id: '4',
      type: 'info' as const,
      title: 'Referral bonus',
      description: 'Friend joined using your code • +500 points',
      timestamp: '1 week ago',
      icon: 'plus' as const
    }
  ]

  const rewards = [
    { id: 1, name: '10% Off Next Purchase', points: 500, type: 'discount', available: true },
    { id: 2, name: 'Free Shipping Coupon', points: 200, type: 'shipping', available: true },
    { id: 3, name: '₹500 Gift Card', points: 5000, type: 'gift_card', available: true },
    { id: 4, name: 'Free Eye Check-up', points: 1000, type: 'service', available: true }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50/30 to-purple-50/30 dark:from-blue-900/10 dark:to-purple-900/10 p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-3">
          <Wallet className="h-8 w-8 text-blue-400" />
          My Wallet & Rewards
        </h1>
        <p className="text-gray-200 mt-2">Manage your points, rewards, and loyalty benefits</p>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Points Card */}
        <Card className="bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-2xl border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10">
            <Star className="h-48 w-48" />
          </div>
          <CardContent className="p-8 relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Star className="h-8 w-8" />
                <span className="text-lg font-semibold">Loyalty Points</span>
              </div>
              <Badge className="bg-white/20 text-white border-white/30">
                {walletData.tier}
              </Badge>
            </div>
            <div className="mb-6">
              <p className="text-sm opacity-90 mb-2">Available Points</p>
              <p className="text-5xl font-bold">{walletData.points.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-500"
                  style={{ width: `${walletData.tierProgress}%` }}
                ></div>
              </div>
              <span className="text-sm opacity-90">{walletData.tierProgress}%</span>
            </div>
            <p className="text-xs opacity-75 mt-2">
              {(walletData.nextTierPoints - walletData.points).toLocaleString()} points to Platinum
            </p>
          </CardContent>
        </Card>

        {/* Wallet Balance Card */}
        <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-2xl border-0 overflow-hidden relative">
          <div className="absolute top-0 right-0 opacity-10">
            <Wallet className="h-48 w-48" />
          </div>
          <CardContent className="p-8 relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Wallet className="h-8 w-8" />
              <span className="text-lg font-semibold">Wallet Balance</span>
            </div>
            <div className="mb-6">
              <p className="text-sm opacity-90 mb-2">Available Balance</p>
              <p className="text-5xl font-bold">₹{walletData.balance.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rewards and Timeline Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rewards Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-5 w-5" />
              Available Rewards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rewards.map((reward) => (
                <div key={reward.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{reward.name}</p>
                    <p className="text-sm text-gray-600">{reward.points} points</p>
                  </div>
                  <Button disabled={!reward.available || walletData.points < reward.points}>
                    Redeem
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Timeline events={timelineEvents} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}