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
            <div className="flex gap-3">
              <Button className="flex-1 bg-white/20 hover:bg-white/30 border-white/30">
                <Plus className="h-4 w-4 mr-2" />
                Add Money
              </Button>
              <Button className="flex-1 bg-white/20 hover:bg-white/30 border-white/30">
                <Download className="h-4 w-4 mr-2" />
                Pay
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="h-5 w-5 text-green-400" />
              <span className="text-sm text-gray-200">Lifetime Earned</span>
            </div>
            <p className="text-2xl font-bold text-white">{walletData.lifetimeEarnings.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Gift className="h-5 w-5 text-blue-400" />
              <span className="text-sm text-gray-200">Lifetime Redeemed</span>
            </div>
            <p className="text-2xl font-bold text-white">{walletData.lifetimeRedeemed.toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="h-5 w-5 text-purple-400" />
              <span className="text-sm text-gray-200">Member Rank</span>
            </div>
            <p className="text-2xl font-bold text-white">#{walletData.rank}</p>
          </CardContent>
        </Card>

        <Card className="bg-white/10 backdrop-blur-sm shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="h-5 w-5 text-yellow-600" />
              <span className="text-sm text-gray-200">Current Tier</span>
            </div>
            <p className="text-2xl font-bold text-yellow-600">{walletData.tier}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="rewards">Redeem Rewards</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
                <CardTitle>Loyalty Tier Benefits</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white">2x points on all purchases</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white">Free shipping on all orders</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white">Priority customer support</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <Check className="h-5 w-5 text-green-400" />
                    <span className="text-white">Early access to new products</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
                <CardTitle>How to Earn Points</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-200">Every ₹100 spent</span>
                    <Badge className="bg-yellow-100 text-yellow-700">+10 points</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-200">Write a review</span>
                    <Badge className="bg-yellow-100 text-yellow-700">+50 points</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-200">Refer a friend</span>
                    <Badge className="bg-yellow-100 text-yellow-700">+500 points</Badge>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-gray-200">Birthday bonus</span>
                    <Badge className="bg-yellow-100 text-yellow-700">+1000 points</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Activity */}
        <TabsContent value="activity">
          <Card>
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Timeline events={timelineEvents} />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Rewards */}
        <TabsContent value="rewards">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward) => (
              <Card key={reward.id} className={`${reward.available ? 'hover:shadow-xl' : 'opacity-60'} transition-all duration-300`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Gift className="h-12 w-12 text-blue-400" />
                    {!reward.available && <Badge>Unavailable</Badge>}
                  </div>
                  <h3 className="font-semibold text-lg text-white mb-2">{reward.name}</h3>
                  <div className="flex items-center gap-2 text-yellow-600 font-bold text-xl mb-4">
                    <Star className="h-5 w-5 fill-yellow-600" />
                    {reward.points.toLocaleString()} points
                  </div>
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                    disabled={!reward.available || walletData.points < reward.points}
                  >
                    {walletData.points >= reward.points ? 'Redeem Now' : `Need ${(reward.points - walletData.points).toLocaleString()} more points`}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
