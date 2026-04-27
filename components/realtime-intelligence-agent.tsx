"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  AlertTriangle,
  Eye,
  Radio,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  MapPin,
  Shield,
  Bell,
  Plus,
  RefreshCw,
  Wifi,
  WifiOff,
  ChevronRight,
  Target,
  Flame,
  Snowflake,
  AlertCircle,
  CheckCircle,
  XCircle,
  Activity,
  Camera,
  UserX,
  Shuffle,
  CreditCard,
  FileText
} from "lucide-react"
import type {
  DealerProfile,
  TableCondition,
  HeatAlert,
  GameUpdate,
  SurveillanceInfo,
  CasinoIntelligence
} from "@/types/intelligence"

// Sample data generators
const generateSampleDealers = (): DealerProfile[] => [
  {
    id: "d1",
    name: "Maria S.",
    casino: "Bellagio",
    tableNumber: "BJ-12",
    shift: "swing",
    penetration: 78,
    speed: "medium",
    friendliness: 4,
    heatLevel: 2,
    shuffleType: "hand",
    notes: "Friendly dealer, good penetration. Doesn't seem to care about bet spreads.",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 15).toISOString()
  },
  {
    id: "d2",
    name: "Tony R.",
    casino: "Caesars Palace",
    tableNumber: "BJ-8",
    shift: "graveyard",
    penetration: 82,
    speed: "fast",
    friendliness: 3,
    heatLevel: 1,
    shuffleType: "hand",
    notes: "Excellent penetration on graveyard. Pit is usually empty. Best conditions found here.",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 45).toISOString()
  },
  {
    id: "d3",
    name: "Jennifer K.",
    casino: "MGM Grand",
    tableNumber: "BJ-3",
    shift: "day",
    penetration: 65,
    speed: "slow",
    friendliness: 5,
    heatLevel: 4,
    shuffleType: "hand",
    notes: "Very friendly but pit boss watches closely. Avoid large spreads during her shift.",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  },
  {
    id: "d4",
    name: "CSM Table",
    casino: "Venetian",
    tableNumber: "BJ-15",
    shift: "day",
    penetration: 0,
    speed: "fast",
    friendliness: 3,
    heatLevel: 1,
    shuffleType: "csm",
    notes: "AVOID - Continuous Shuffle Machine. No counting opportunities.",
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  }
]

const generateSampleTables = (): TableCondition[] => [
  {
    id: "t1",
    casino: "Bellagio",
    tableNumber: "BJ-12",
    minBet: 25,
    maxBet: 5000,
    decks: 6,
    rules: { h17: false, das: true, surrender: true, rsa: true, bj_payout: "3:2" },
    penetration: 78,
    crowdLevel: "moderate",
    heatLevel: 2,
    currentDealer: "Maria S.",
    isActive: true,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 5).toISOString()
  },
  {
    id: "t2",
    casino: "Caesars Palace",
    tableNumber: "BJ-8",
    minBet: 15,
    maxBet: 3000,
    decks: 6,
    rules: { h17: true, das: true, surrender: false, rsa: false, bj_payout: "3:2" },
    penetration: 82,
    crowdLevel: "light",
    heatLevel: 1,
    currentDealer: "Tony R.",
    isActive: true,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 10).toISOString()
  },
  {
    id: "t3",
    casino: "Wynn",
    tableNumber: "BJ-5",
    minBet: 100,
    maxBet: 10000,
    decks: 2,
    rules: { h17: false, das: true, surrender: true, rsa: true, bj_payout: "3:2" },
    penetration: 72,
    crowdLevel: "empty",
    heatLevel: 3,
    currentDealer: "David L.",
    isActive: true,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 2).toISOString()
  },
  {
    id: "t4",
    casino: "MGM Grand",
    tableNumber: "BJ-3",
    minBet: 25,
    maxBet: 2000,
    decks: 6,
    rules: { h17: true, das: true, surrender: false, rsa: false, bj_payout: "6:5" },
    penetration: 65,
    crowdLevel: "heavy",
    heatLevel: 4,
    currentDealer: "Jennifer K.",
    isActive: true,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 8).toISOString()
  }
]

const generateSampleAlerts = (): HeatAlert[] => [
  {
    id: "a1",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    casino: "Bellagio",
    tableNumber: "BJ-7",
    type: "pit_boss",
    severity: "medium",
    description: "Pit boss approached and stood behind for 10 minutes watching bet spread",
    reportedBy: "TeamMember_A"
  },
  {
    id: "a2",
    timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    casino: "Caesars Palace",
    tableNumber: "BJ-12",
    type: "shuffle_up",
    severity: "high",
    description: "Dealer shuffled with 2 decks remaining after big bet increase",
    reportedBy: "Scout_3"
  },
  {
    id: "a3",
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    casino: "Aria",
    tableNumber: "BJ-4",
    type: "backoff",
    severity: "critical",
    description: "Player backed off after 2 hour session. Rated 1-12 spread was noticed.",
    reportedBy: "TeamMember_B"
  },
  {
    id: "a4",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    casino: "Venetian",
    tableNumber: "BJ-9",
    type: "id_request",
    severity: "medium",
    description: "Asked for ID for players card sign-up. Declined politely, no further action.",
    reportedBy: "Scout_1"
  }
]

const generateSampleUpdates = (): GameUpdate[] => [
  {
    id: "u1",
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    type: "new_table",
    casino: "Wynn",
    tableNumber: "BJ-22",
    title: "New Double Deck Table Open",
    description: "Wynn added a new $100 min double deck table with excellent rules. S17, DAS, RSA, surrender available.",
    impact: "positive"
  },
  {
    id: "u2",
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    type: "rule_change",
    casino: "Flamingo",
    title: "6:5 Blackjack Now Standard",
    description: "All $25 and under tables at Flamingo have switched to 6:5 blackjack payouts. Avoid.",
    impact: "negative"
  },
  {
    id: "u3",
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    type: "promotion",
    casino: "Park MGM",
    title: "2x Comp Dollars Weekend",
    description: "Park MGM offering 2x comp dollars this weekend. Good cover for sessions.",
    impact: "positive"
  },
  {
    id: "u4",
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    type: "dealer_change",
    casino: "Bellagio",
    tableNumber: "BJ-12",
    title: "Shift Change Alert",
    description: "Maria S. now dealing at BJ-12. Excellent penetration historically.",
    impact: "positive"
  }
]

const generateSurveillanceInfo = (): SurveillanceInfo[] => [
  {
    id: "s1",
    casino: "Bellagio",
    cameraPositions: ["Overhead PTZ on each table", "Fixed wide-angle pit coverage", "Face capture at entry"],
    knownCountermeasures: ["Facial recognition active", "Bet tracking software", "AI behavior analysis"],
    backoffHistory: 12,
    idPolicy: "sometimes",
    heatTolerance: "medium",
    notes: "Sophisticated surveillance. Keep sessions under 2 hours. Vary entry points."
  },
  {
    id: "s2",
    casino: "Caesars Palace",
    cameraPositions: ["Standard overhead", "Pit boss body cams (new)", "Entry/exit tracking"],
    knownCountermeasures: ["OSN database access", "Bet spread alerts"],
    backoffHistory: 8,
    idPolicy: "sometimes",
    heatTolerance: "medium",
    notes: "Recently upgraded surveillance. Pit bosses now have body cams. Be cautious."
  },
  {
    id: "s3",
    casino: "Off-Strip Local",
    cameraPositions: ["Basic overhead coverage", "Minimal tracking"],
    knownCountermeasures: ["Manual observation only"],
    backoffHistory: 1,
    idPolicy: "never",
    heatTolerance: "high",
    notes: "Low-tech surveillance. Good for sessions but low limits. Max spread 1-6 recommended."
  }
]

export default function RealtimeIntelligenceAgent() {
  const [isOnline, setIsOnline] = useState(true)
  const [activeTab, setActiveTab] = useState<'live' | 'tables' | 'dealers' | 'alerts' | 'surveillance' | 'report'>('live')
  const [dealers, setDealers] = useState<DealerProfile[]>([])
  const [tables, setTables] = useState<TableCondition[]>([])
  const [alerts, setAlerts] = useState<HeatAlert[]>([])
  const [updates, setUpdates] = useState<GameUpdate[]>([])
  const [surveillance, setSurveillance] = useState<SurveillanceInfo[]>([])
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [filterCasino, setFilterCasino] = useState<string>("")

  // Initialize sample data
  useEffect(() => {
    setDealers(generateSampleDealers())
    setTables(generateSampleTables())
    setAlerts(generateSampleAlerts())
    setUpdates(generateSampleUpdates())
    setSurveillance(generateSurveillanceInfo())
  }, [])

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      setLastRefresh(new Date())
      // Simulate occasional new alerts
      if (Math.random() > 0.7) {
        const newAlert: HeatAlert = {
          id: `a${Date.now()}`,
          timestamp: new Date().toISOString(),
          casino: ["Bellagio", "Caesars Palace", "MGM Grand", "Wynn"][Math.floor(Math.random() * 4)],
          tableNumber: `BJ-${Math.floor(Math.random() * 20) + 1}`,
          type: ["pit_boss", "surveillance", "shuffle_up"][Math.floor(Math.random() * 3)] as HeatAlert['type'],
          severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as HeatAlert['severity'],
          description: "New activity detected - check details",
          reportedBy: "System"
        }
        setAlerts(prev => [newAlert, ...prev].slice(0, 20))
      }
    }, 30000) // Every 30 seconds

    return () => clearInterval(interval)
  }, [autoRefresh])

  const refreshData = useCallback(() => {
    setLastRefresh(new Date())
    // In production, this would fetch from API
  }, [])

  const getHeatColor = (level: number) => {
    switch (level) {
      case 1: return "bg-blue-500"
      case 2: return "bg-green-500"
      case 3: return "bg-yellow-500"
      case 4: return "bg-orange-500"
      case 5: return "bg-red-500"
      default: return "bg-gray-500"
    }
  }

  const getHeatLabel = (level: number) => {
    switch (level) {
      case 1: return "Ice Cold"
      case 2: return "Cool"
      case 3: return "Warm"
      case 4: return "Hot"
      case 5: return "On Fire"
      default: return "Unknown"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "bg-blue-500/20 text-blue-400 border-blue-500/50"
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/50"
      case "high": return "bg-orange-500/20 text-orange-400 border-orange-500/50"
      case "critical": return "bg-red-500/20 text-red-400 border-red-500/50"
      default: return "bg-gray-500/20 text-gray-400"
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "positive": return "text-green-400"
      case "negative": return "text-red-400"
      default: return "text-gray-400"
    }
  }

  const getImpactIcon = (impact: string) => {
    switch (impact) {
      case "positive": return <TrendingUp className="w-4 h-4" />
      case "negative": return <TrendingDown className="w-4 h-4" />
      default: return <Activity className="w-4 h-4" />
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  const filteredTables = tables.filter(t => 
    !filterCasino || t.casino.toLowerCase().includes(filterCasino.toLowerCase())
  )

  const filteredDealers = dealers.filter(d =>
    !filterCasino || d.casino.toLowerCase().includes(filterCasino.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Radio className="w-6 h-6 text-green-400" />
              Real-Time Intelligence Agent
            </h1>
            <p className="text-slate-400 text-sm">Live dealer updates, game conditions, heat monitoring</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              {isOnline ? (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                  <Wifi className="w-3 h-3 mr-1" />
                  Live
                </Badge>
              ) : (
                <Badge className="bg-red-500/20 text-red-400 border-red-500/50">
                  <WifiOff className="w-3 h-3 mr-1" />
                  Offline
                </Badge>
              )}
              <span className="text-slate-500">Updated {formatTimeAgo(lastRefresh.toISOString())}</span>
            </div>
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={refreshData}
              className="border-slate-600"
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Refresh
            </Button>
          </div>
        </div>

        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-white">{tables.filter(t => t.isActive).length}</div>
              <div className="text-xs text-slate-400">Active Tables</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-green-400">{tables.filter(t => t.heatLevel <= 2).length}</div>
              <div className="text-xs text-slate-400">Low Heat</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-red-400">{alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length}</div>
              <div className="text-xs text-slate-400">High Alerts</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-blue-400">{dealers.filter(d => d.penetration >= 75).length}</div>
              <div className="text-xs text-slate-400">Good Pen</div>
            </CardContent>
          </Card>
          <Card className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-3 text-center">
              <div className="text-2xl font-bold text-yellow-400">{updates.length}</div>
              <div className="text-xs text-slate-400">Updates Today</div>
            </CardContent>
          </Card>
        </div>

        {/* Settings Row */}
        <div className="flex flex-wrap items-center gap-4 p-3 bg-slate-800/30 rounded-lg border border-slate-700">
          <div className="flex items-center gap-2">
            <Switch checked={autoRefresh} onCheckedChange={setAutoRefresh} />
            <Label className="text-sm text-slate-300">Auto-refresh</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
            <Label className="text-sm text-slate-300">Notifications</Label>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <Label className="text-sm text-slate-400">Filter:</Label>
            <Input
              placeholder="Casino name..."
              value={filterCasino}
              onChange={(e) => setFilterCasino(e.target.value)}
              className="w-40 h-8 bg-slate-700 border-slate-600 text-white text-sm"
            />
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'live', label: 'Live Feed', icon: Radio },
            { id: 'tables', label: 'Tables', icon: Target },
            { id: 'dealers', label: 'Dealers', icon: Users },
            { id: 'alerts', label: 'Heat Alerts', icon: AlertTriangle },
            { id: 'surveillance', label: 'Surveillance', icon: Camera },
            { id: 'report', label: 'Submit Report', icon: FileText }
          ].map(tab => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={activeTab === tab.id 
                ? "bg-blue-600 hover:bg-blue-700" 
                : "border-slate-600 text-slate-300 hover:bg-slate-700"}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
              {tab.id === 'alerts' && alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white text-xs px-1.5">
                  {alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length}
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {/* Live Feed Tab */}
          {activeTab === 'live' && (
            <div className="grid md:grid-cols-2 gap-4">
              {/* Recent Updates */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-blue-400" />
                    Game Updates
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-3">
                      {updates.map(update => (
                        <div key={update.id} className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <span className={getImpactColor(update.impact)}>
                                  {getImpactIcon(update.impact)}
                                </span>
                                <span className="font-medium text-white">{update.title}</span>
                              </div>
                              <p className="text-sm text-slate-400 mt-1">{update.description}</p>
                              <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                                <MapPin className="w-3 h-3" />
                                {update.casino}
                                {update.tableNumber && <span>- {update.tableNumber}</span>}
                                <Clock className="w-3 h-3 ml-2" />
                                {formatTimeAgo(update.timestamp)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Heat Alerts Summary */}
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                    Recent Heat Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-3">
                      {alerts.slice(0, 10).map(alert => (
                        <div 
                          key={alert.id} 
                          className={`p-3 rounded-lg border ${getSeverityColor(alert.severity)}`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                                  {alert.severity.toUpperCase()}
                                </Badge>
                                <span className="text-sm font-medium text-white capitalize">
                                  {alert.type.replace('_', ' ')}
                                </span>
                              </div>
                              <p className="text-sm text-slate-300 mt-1">{alert.description}</p>
                              <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                                <MapPin className="w-3 h-3" />
                                {alert.casino} - {alert.tableNumber}
                                <Clock className="w-3 h-3 ml-2" />
                                {formatTimeAgo(alert.timestamp)}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Tables Tab */}
          {activeTab === 'tables' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTables.map(table => (
                <Card key={table.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white text-lg">
                        {table.casino} - {table.tableNumber}
                      </CardTitle>
                      <Badge className={`${getHeatColor(table.heatLevel)} text-white`}>
                        {table.heatLevel <= 2 ? <Snowflake className="w-3 h-3 mr-1" /> : <Flame className="w-3 h-3 mr-1" />}
                        {getHeatLabel(table.heatLevel)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-slate-400">Min/Max:</div>
                      <div className="text-white">${table.minBet}-${table.maxBet}</div>
                      <div className="text-slate-400">Decks:</div>
                      <div className="text-white">{table.decks}</div>
                      <div className="text-slate-400">Penetration:</div>
                      <div className={table.penetration >= 75 ? "text-green-400" : table.penetration >= 65 ? "text-yellow-400" : "text-red-400"}>
                        {table.penetration}%
                      </div>
                      <div className="text-slate-400">Crowd:</div>
                      <div className="text-white capitalize">{table.crowdLevel}</div>
                      <div className="text-slate-400">Dealer:</div>
                      <div className="text-white">{table.currentDealer}</div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {table.rules.h17 ? (
                        <Badge variant="outline" className="text-red-400 border-red-500/50 text-xs">H17</Badge>
                      ) : (
                        <Badge variant="outline" className="text-green-400 border-green-500/50 text-xs">S17</Badge>
                      )}
                      {table.rules.das && <Badge variant="outline" className="text-green-400 border-green-500/50 text-xs">DAS</Badge>}
                      {table.rules.surrender && <Badge variant="outline" className="text-green-400 border-green-500/50 text-xs">LS</Badge>}
                      {table.rules.rsa && <Badge variant="outline" className="text-green-400 border-green-500/50 text-xs">RSA</Badge>}
                      <Badge variant="outline" className={table.rules.bj_payout === '3:2' ? "text-green-400 border-green-500/50" : "text-red-400 border-red-500/50"}>
                        {table.rules.bj_payout}
                      </Badge>
                    </div>
                    <div className="text-xs text-slate-500">
                      Updated {formatTimeAgo(table.lastUpdated)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Dealers Tab */}
          {activeTab === 'dealers' && (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredDealers.map(dealer => (
                <Card key={dealer.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">{dealer.name}</CardTitle>
                      <Badge className={`${getHeatColor(dealer.heatLevel)} text-white`}>
                        Heat: {dealer.heatLevel}/5
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-400">
                      {dealer.casino} - {dealer.tableNumber} | {dealer.shift} shift
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="text-slate-400">Penetration:</div>
                      <div className={dealer.penetration >= 75 ? "text-green-400 font-medium" : dealer.penetration >= 65 ? "text-yellow-400" : "text-red-400"}>
                        {dealer.penetration > 0 ? `${dealer.penetration}%` : "N/A (CSM)"}
                      </div>
                      <div className="text-slate-400">Speed:</div>
                      <div className="text-white capitalize">{dealer.speed}</div>
                      <div className="text-slate-400">Friendliness:</div>
                      <div className="text-white">{"★".repeat(dealer.friendliness)}{"☆".repeat(5-dealer.friendliness)}</div>
                      <div className="text-slate-400">Shuffle:</div>
                      <div className={dealer.shuffleType === 'csm' ? "text-red-400" : "text-white"}>
                        {dealer.shuffleType.toUpperCase()}
                      </div>
                    </div>
                    <div className="p-2 bg-slate-700/50 rounded text-sm text-slate-300">
                      {dealer.notes}
                    </div>
                    <div className="text-xs text-slate-500">
                      Updated {formatTimeAgo(dealer.lastUpdated)}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Heat Alerts Tab */}
          {activeTab === 'alerts' && (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">All Heat Alerts</CardTitle>
                <CardDescription className="text-slate-400">
                  Monitor backoffs, shuffle-ups, pit boss attention, and surveillance activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-3">
                    {alerts.map(alert => (
                      <div 
                        key={alert.id} 
                        className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}
                      >
                        <div className="flex items-start gap-4">
                          <div className="mt-1">
                            {alert.type === 'backoff' && <UserX className="w-5 h-5 text-red-400" />}
                            {alert.type === 'pit_boss' && <Eye className="w-5 h-5 text-orange-400" />}
                            {alert.type === 'surveillance' && <Camera className="w-5 h-5 text-yellow-400" />}
                            {alert.type === 'shuffle_up' && <Shuffle className="w-5 h-5 text-orange-400" />}
                            {alert.type === 'bet_spread_warning' && <CreditCard className="w-5 h-5 text-yellow-400" />}
                            {alert.type === 'id_request' && <FileText className="w-5 h-5 text-blue-400" />}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <Badge variant="outline" className={getSeverityColor(alert.severity)}>
                                {alert.severity.toUpperCase()}
                              </Badge>
                              <span className="font-medium text-white capitalize">
                                {alert.type.replace(/_/g, ' ')}
                              </span>
                              <span className="text-slate-500">at</span>
                              <span className="text-white">{alert.casino} - {alert.tableNumber}</span>
                            </div>
                            <p className="text-slate-300 mt-2">{alert.description}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                              <span><Clock className="w-3 h-3 inline mr-1" />{formatTimeAgo(alert.timestamp)}</span>
                              <span><Users className="w-3 h-3 inline mr-1" />{alert.reportedBy}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          )}

          {/* Surveillance Tab */}
          {activeTab === 'surveillance' && (
            <div className="space-y-4">
              {surveillance.map(info => (
                <Card key={info.id} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <Shield className="w-5 h-5 text-purple-400" />
                        {info.casino}
                      </CardTitle>
                      <Badge className={
                        info.heatTolerance === 'high' ? "bg-green-500/20 text-green-400 border-green-500/50" :
                        info.heatTolerance === 'medium' ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/50" :
                        "bg-red-500/20 text-red-400 border-red-500/50"
                      }>
                        Heat Tolerance: {info.heatTolerance}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-1">
                          <Camera className="w-4 h-4" /> Camera Positions
                        </h4>
                        <ul className="space-y-1">
                          {info.cameraPositions.map((pos, i) => (
                            <li key={i} className="text-sm text-slate-400 flex items-center gap-2">
                              <ChevronRight className="w-3 h-3" />{pos}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" /> Known Countermeasures
                        </h4>
                        <ul className="space-y-1">
                          {info.knownCountermeasures.map((measure, i) => (
                            <li key={i} className="text-sm text-slate-400 flex items-center gap-2">
                              <ChevronRight className="w-3 h-3" />{measure}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="p-3 bg-slate-700/50 rounded text-center">
                        <div className="text-2xl font-bold text-red-400">{info.backoffHistory}</div>
                        <div className="text-slate-400">Known Backoffs</div>
                      </div>
                      <div className="p-3 bg-slate-700/50 rounded text-center">
                        <div className={`text-lg font-bold ${
                          info.idPolicy === 'never' ? 'text-green-400' : 
                          info.idPolicy === 'sometimes' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {info.idPolicy.toUpperCase()}
                        </div>
                        <div className="text-slate-400">ID Policy</div>
                      </div>
                      <div className="p-3 bg-slate-700/50 rounded text-center">
                        <div className={`text-lg font-bold ${
                          info.heatTolerance === 'high' ? 'text-green-400' : 
                          info.heatTolerance === 'medium' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {info.heatTolerance.toUpperCase()}
                        </div>
                        <div className="text-slate-400">Tolerance</div>
                      </div>
                    </div>
                    <div className="p-3 bg-slate-700/30 rounded border border-slate-600">
                      <h4 className="text-sm font-medium text-white mb-1">Intel Notes</h4>
                      <p className="text-sm text-slate-300">{info.notes}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Submit Report Tab */}
          {activeTab === 'report' && (
            <Card className="bg-slate-800/50 border-slate-700 max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="text-white">Submit Intelligence Report</CardTitle>
                <CardDescription className="text-slate-400">
                  Share dealer info, table conditions, or heat alerts with the network
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-slate-300">Report Type</Label>
                    <select className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white">
                      <option value="dealer">Dealer Info</option>
                      <option value="table">Table Conditions</option>
                      <option value="heat">Heat Alert</option>
                      <option value="surveillance">Surveillance Update</option>
                      <option value="other">Other Intel</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Casino</Label>
                    <Input 
                      placeholder="e.g., Bellagio"
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Table Number</Label>
                    <Input 
                      placeholder="e.g., BJ-12"
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-slate-300">Heat Level</Label>
                    <select className="w-full p-2 bg-slate-700 border border-slate-600 rounded text-white">
                      <option value="1">1 - Ice Cold</option>
                      <option value="2">2 - Cool</option>
                      <option value="3">3 - Warm</option>
                      <option value="4">4 - Hot</option>
                      <option value="5">5 - On Fire</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Details</Label>
                  <textarea 
                    rows={4}
                    placeholder="Describe dealer behavior, penetration, pit boss activity, surveillance concerns, etc..."
                    className="w-full p-3 bg-slate-700 border border-slate-600 rounded text-white resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Plus className="w-4 h-4 mr-2" />
                    Submit Report
                  </Button>
                  <Button variant="outline" className="border-slate-600">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
