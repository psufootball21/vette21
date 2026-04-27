"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield, AlertTriangle, Eye, Clock, MapPin, Users, TrendingUp, Bell, Search } from "lucide-react"

interface SurveillanceAlert {
  id: string
  casino: string
  location: string
  alertType: "heat" | "backoff" | "trespass" | "surveillance" | "policy_change"
  severity: "low" | "medium" | "high" | "critical"
  timestamp: Date
  description: string
  reporter: string
  verified: boolean
}

interface CasinoIntelligence {
  id: string
  name: string
  location: string
  heatLevel: "green" | "yellow" | "orange" | "red"
  lastUpdate: Date
  conditions: {
    surveillance: "light" | "moderate" | "heavy" | "extreme"
    tolerance: "high" | "medium" | "low" | "zero"
    countermeasures: string[]
  }
  recentActivity: string[]
  notes: string
}

export default function LiveSurveillance() {
  const [alerts, setAlerts] = useState<SurveillanceAlert[]>([])
  const [intelligence, setIntelligence] = useState<CasinoIntelligence[]>([])
  const [selectedTab, setSelectedTab] = useState("alerts")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [autoRefresh, setAutoRefresh] = useState(true)

  // Simulate real-time data updates
  useEffect(() => {
    // Initialize with sample data
    const initialAlerts: SurveillanceAlert[] = [
      {
        id: "alert-001",
        casino: "Bellagio",
        location: "Las Vegas, NV",
        alertType: "heat",
        severity: "medium",
        timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
        description: "Increased pit boss attention on high-limit tables. Multiple floor supervisors observed.",
        reporter: "AP_Vegas_Pro",
        verified: true,
      },
      {
        id: "alert-002",
        casino: "Aria Resort & Casino",
        location: "Las Vegas, NV",
        alertType: "policy_change",
        severity: "high",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
        description: "New shuffle policy implemented: 50% penetration maximum on all tables.",
        reporter: "VegasIntel",
        verified: true,
      },
      {
        id: "alert-003",
        casino: "Borgata",
        location: "Atlantic City, NJ",
        alertType: "surveillance",
        severity: "low",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
        description: "New facial recognition system installed at main entrance.",
        reporter: "AC_Observer",
        verified: false,
      },
      {
        id: "alert-004",
        casino: "Mohegan Sun",
        location: "Uncasville, CT",
        alertType: "backoff",
        severity: "critical",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6), // 6 hours ago
        description: "Multiple APs backed off during day shift. Increased scrutiny on all counting play.",
        reporter: "CT_Network",
        verified: true,
      },
      {
        id: "alert-005",
        casino: "Mount Airy Casino Resort",
        location: "Mount Pocono, PA",
        alertType: "surveillance",
        severity: "low",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
        description: "Normal operations confirmed. Light surveillance maintained. Good conditions for advantage play.",
        reporter: "PA_Observer",
        verified: true,
      },
    ]

    const initialIntelligence: CasinoIntelligence[] = [
      {
        id: "bellagio-intel",
        name: "Bellagio",
        location: "Las Vegas, NV",
        heatLevel: "yellow",
        lastUpdate: new Date(),
        conditions: {
          surveillance: "moderate",
          tolerance: "medium",
          countermeasures: ["Increased shuffle frequency", "Pit boss monitoring", "Bet spread limits"],
        },
        recentActivity: [
          "Floor supervisor training on counting detection",
          "New shuffle machines on 3 tables",
          "Increased security presence during peak hours",
        ],
        notes: "Generally playable but exercise caution on weekends. High-limit room more tolerant.",
      },
      {
        id: "aria-intel",
        name: "Aria Resort & Casino",
        location: "Las Vegas, NV",
        heatLevel: "orange",
        lastUpdate: new Date(Date.now() - 1000 * 60 * 60 * 2),
        conditions: {
          surveillance: "heavy",
          tolerance: "low",
          countermeasures: ["Reduced penetration", "Frequent shuffles", "Facial recognition", "Database sharing"],
        },
        recentActivity: [
          "Policy change: 50% max penetration",
          "New surveillance equipment installed",
          "Increased coordination with other MGM properties",
        ],
        notes: "Avoid for now. Recent crackdown on advantage play. Consider other venues.",
      },
      {
        id: "borgata-intel",
        name: "Borgata Hotel Casino & Spa",
        location: "Atlantic City, NJ",
        heatLevel: "green",
        lastUpdate: new Date(Date.now() - 1000 * 60 * 30),
        conditions: {
          surveillance: "light",
          tolerance: "high",
          countermeasures: ["Standard procedures only"],
        },
        recentActivity: [
          "No significant changes reported",
          "Consistent dealer training",
          "Normal operations maintained",
        ],
        notes: "Currently favorable conditions. Good penetration and tolerance levels maintained.",
      },
      {
        id: "mount-airy-intel",
        name: "Mount Airy Casino Resort",
        location: "Mount Pocono, PA",
        heatLevel: "green",
        lastUpdate: new Date(),
        conditions: {
          surveillance: "light",
          tolerance: "high",
          countermeasures: ["Standard procedures only"],
        },
        recentActivity: [
          "No significant changes reported",
          "Maintained favorable penetration levels",
          "Low floor supervision during day shift",
        ],
        notes:
          "Excellent AP conditions. Mountain resort atmosphere with professional staff. High penetration and minimal heat make this a top Pennsylvania destination.",
      },
    ]

    setAlerts(initialAlerts)
    setIntelligence(initialIntelligence)

    // Simulate periodic updates
    if (autoRefresh) {
      const interval = setInterval(() => {
        // Randomly add new alerts
        if (Math.random() < 0.3) {
          const newAlert: SurveillanceAlert = {
            id: `alert-${Date.now()}`,
            casino: ["Caesars Palace", "Wynn", "Venetian", "Paris"][Math.floor(Math.random() * 4)],
            location: "Las Vegas, NV",
            alertType: ["heat", "surveillance", "policy_change"][Math.floor(Math.random() * 3)] as any,
            severity: ["low", "medium", "high"][Math.floor(Math.random() * 3)] as any,
            timestamp: new Date(),
            description: "Automated surveillance update detected.",
            reporter: "System",
            verified: false,
          }
          setAlerts((prev) => [newAlert, ...prev.slice(0, 19)]) // Keep last 20 alerts
        }
      }, 30000) // Update every 30 seconds

      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.casino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSeverity = filterSeverity === "all" || alert.severity === filterSeverity

    return matchesSearch && matchesSeverity
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-red-600 bg-red-50 border-red-200"
      case "high":
        return "text-orange-600 bg-orange-50 border-orange-200"
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "low":
        return "text-blue-600 bg-blue-50 border-blue-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const getHeatLevelColor = (level: string) => {
    switch (level) {
      case "red":
        return "bg-red-500"
      case "orange":
        return "bg-orange-500"
      case "yellow":
        return "bg-yellow-500"
      case "green":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "heat":
        return <TrendingUp className="h-4 w-4" />
      case "backoff":
        return <AlertTriangle className="h-4 w-4" />
      case "surveillance":
        return <Eye className="h-4 w-4" />
      case "policy_change":
        return <Bell className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Live Surveillance Intelligence</h2>
        <p className="text-lg text-muted-foreground">Real-time casino surveillance and heat management</p>
      </div>

      {/* Status Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Bell className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
                <p className="text-2xl font-bold text-red-600">
                  {alerts.filter((a) => a.severity === "critical" || a.severity === "high").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Safe Venues</p>
                <p className="text-2xl font-bold text-green-600">
                  {intelligence.filter((i) => i.heatLevel === "green").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Monitored Casinos</p>
                <p className="text-2xl font-bold text-blue-600">{intelligence.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Network Reports</p>
                <p className="text-2xl font-bold text-purple-600">{alerts.filter((a) => a.verified).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="alerts">Live Alerts</TabsTrigger>
          <TabsTrigger value="intelligence">Casino Intel</TabsTrigger>
          <TabsTrigger value="heatmap">Heat Map</TabsTrigger>
          <TabsTrigger value="reports">Field Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="alerts" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search alerts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    className="px-3 py-2 border rounded-md"
                  >
                    <option value="all">All Severities</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                  <Button
                    variant={autoRefresh ? "default" : "outline"}
                    onClick={() => setAutoRefresh(!autoRefresh)}
                    size="sm"
                  >
                    Auto Refresh
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alerts List */}
          <div className="space-y-4">
            {filteredAlerts.map((alert) => (
              <Alert key={alert.id} className={getSeverityColor(alert.severity)}>
                <div className="flex items-start space-x-3">
                  <div className="mt-1">{getAlertIcon(alert.alertType)}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold">{alert.casino}</h4>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{alert.location}</span>
                          <Clock className="h-3 w-3 ml-2" />
                          <span>{alert.timestamp.toLocaleTimeString()}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant={alert.verified ? "default" : "secondary"}>
                          {alert.verified ? "Verified" : "Unverified"}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {alert.severity}
                        </Badge>
                      </div>
                    </div>
                    <AlertDescription className="mb-2">{alert.description}</AlertDescription>
                    <div className="text-xs text-muted-foreground">Reported by: {alert.reporter}</div>
                  </div>
                </div>
              </Alert>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intelligence" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {intelligence.map((intel) => (
              <Card key={intel.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl">{intel.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{intel.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getHeatLevelColor(intel.heatLevel)}`} />
                      <span className="text-sm font-medium capitalize">{intel.heatLevel} Heat</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Surveillance:</span>
                      <Badge variant="outline" className="ml-2 capitalize">
                        {intel.conditions.surveillance}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium">Tolerance:</span>
                      <Badge variant="outline" className="ml-2 capitalize">
                        {intel.conditions.tolerance}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Active Countermeasures:</h5>
                    <div className="flex flex-wrap gap-1">
                      {intel.conditions.countermeasures.map((measure, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {measure}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Recent Activity:</h5>
                    <ul className="text-sm space-y-1">
                      {intel.recentActivity.map((activity, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground">{intel.notes}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-muted-foreground">
                        Last updated: {intel.lastUpdate.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Regional Heat Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Las Vegas Strip</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      <span className="text-sm">Orange Alert</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Increased surveillance activity. Multiple policy changes reported.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Downtown Vegas</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <span className="text-sm">Yellow Alert</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Moderate conditions. Standard surveillance protocols.
                    </p>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Atlantic City</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span className="text-sm">Green Status</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Favorable conditions. Normal operations maintained.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Submit Field Report</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Casino Name" />
                <Input placeholder="Location" />
              </div>
              <select className="w-full px-3 py-2 border rounded-md">
                <option>Select Alert Type</option>
                <option value="heat">Heat Level Change</option>
                <option value="surveillance">Surveillance Update</option>
                <option value="policy_change">Policy Change</option>
                <option value="backoff">Backoff Incident</option>
              </select>
              <textarea
                className="w-full px-3 py-2 border rounded-md"
                rows={4}
                placeholder="Detailed description of conditions, changes, or incidents..."
              />
              <Button className="w-full">Submit Report</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Intelligence Network</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Join the Network</h3>
                <p className="text-muted-foreground mb-4">
                  Connect with other advantage players to share real-time intelligence and stay ahead of casino
                  countermeasures.
                </p>
                <Button>Join Intelligence Network</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
