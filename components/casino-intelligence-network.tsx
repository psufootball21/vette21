"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  AlertTriangle,
  Eye,
  Clock,
  MapPin,
  Users,
  TrendingUp,
  Bell,
  Search,
  Globe,
  Database,
  Activity,
  Zap,
} from "lucide-react"

interface IntelligenceReport {
  id: string
  casino: string
  location: string
  reportType: "conditions" | "heat" | "surveillance" | "policy" | "personnel"
  severity: "info" | "warning" | "critical"
  timestamp: Date
  reporter: string
  verified: boolean
  title: string
  description: string
  tags: string[]
  upvotes: number
  downvotes: number
}

interface CasinoProfile {
  id: string
  name: string
  location: string
  coordinates: { lat: number; lng: number }
  intelligence: {
    heatLevel: "Green" | "Yellow" | "Orange" | "Red"
    lastUpdate: Date
    reportCount: number
    reliability: number
    trends: {
      direction: "improving" | "stable" | "declining"
      confidence: number
    }
  }
  gameConditions: {
    penetration: number
    shuffleFrequency: string
    dealerTraining: string
    floorSupervision: string
    backoffFrequency: number
  }
  surveillance: {
    level: "Light" | "Moderate" | "Heavy" | "Extreme"
    technology: string[]
    coverage: string[]
    countermeasures: string[]
  }
  recentActivity: IntelligenceReport[]
}

export default function CasinoIntelligenceNetwork() {
  const [reports, setReports] = useState<IntelligenceReport[]>([])
  const [profiles, setProfiles] = useState<CasinoProfile[]>([])
  const [selectedTab, setSelectedTab] = useState("live-feed")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [filterType, setFilterType] = useState("all")
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [newReport, setNewReport] = useState({
    casino: "",
    reportType: "conditions",
    title: "",
    description: "",
    tags: "",
  })

  // Initialize with comprehensive intelligence data
  useEffect(() => {
    const initialReports: IntelligenceReport[] = [
      {
        id: "intel-001",
        casino: "Bellagio",
        location: "Las Vegas, NV",
        reportType: "surveillance",
        severity: "warning",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        reporter: "VegasIntel_Pro",
        verified: true,
        title: "New Facial Recognition System Deployed",
        description:
          "Advanced facial recognition cameras installed at all entrances. System appears to be connected to Griffin database. Increased scrutiny on known advantage players.",
        tags: ["facial-recognition", "surveillance", "griffin", "entrance"],
        upvotes: 23,
        downvotes: 2,
      },
      {
        id: "intel-002",
        casino: "Aria Resort & Casino",
        location: "Las Vegas, NV",
        reportType: "policy",
        severity: "critical",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        reporter: "AP_Network",
        verified: true,
        title: "Penetration Reduced to 40% on All Tables",
        description:
          "Management directive to reduce penetration to maximum 40% on all blackjack tables. Dealers instructed to shuffle more frequently. Effective immediately.",
        tags: ["penetration", "policy-change", "shuffle", "management"],
        upvotes: 45,
        downvotes: 1,
      },
      {
        id: "intel-003",
        casino: "Borgata",
        location: "Atlantic City, NJ",
        reportType: "conditions",
        severity: "info",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
        reporter: "EastCoast_Observer",
        verified: true,
        title: "Favorable Conditions Continue",
        description:
          "Penetration remains at 70-75%. Dealers friendly and professional. Floor supervision minimal during day shift. Good comps and atmosphere.",
        tags: ["favorable", "penetration", "comps", "day-shift"],
        upvotes: 18,
        downvotes: 0,
      },
      {
        id: "intel-004",
        casino: "Foxwoods Resort Casino",
        location: "Mashantucket, CT",
        reportType: "personnel",
        severity: "warning",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
        reporter: "TribalWatch",
        verified: false,
        title: "New Pit Boss with AP Experience",
        description:
          "Former Las Vegas pit boss hired. Known for aggressive countermeasures and AP detection. Working evening shift in high-limit area.",
        tags: ["personnel", "pit-boss", "high-limit", "evening-shift"],
        upvotes: 12,
        downvotes: 3,
      },
      {
        id: "intel-005",
        casino: "Commerce Casino",
        location: "Commerce, CA",
        reportType: "heat",
        severity: "warning",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
        reporter: "CA_CardRoom_Intel",
        verified: true,
        title: "Increased Heat on High-Stakes Players",
        description:
          "Multiple reports of increased scrutiny on players betting over $100. Floor managers more attentive. Several warnings issued to suspected counters.",
        tags: ["heat", "high-stakes", "warnings", "floor-managers"],
        upvotes: 31,
        downvotes: 4,
      },
      {
        id: "alert-005",
        casino: "Mount Airy Casino Resort",
        location: "Mount Pocono, PA",
        reportType: "policy",
        severity: "info",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
        reporter: "PoconoNetwork",
        verified: true,
        title: "Enhanced Player Rewards Program Launched",
        description: "Better comp rates for table game players.",
        tags: ["player-rewards", "policy-change", "comps"],
        upvotes: 15,
        downvotes: 0,
      },
    ]

    const initialProfiles: CasinoProfile[] = [
      {
        id: "bellagio-profile",
        name: "Bellagio",
        location: "Las Vegas, NV",
        coordinates: { lat: 36.1126, lng: -115.1767 },
        intelligence: {
          heatLevel: "Yellow",
          lastUpdate: new Date(),
          reportCount: 47,
          reliability: 92,
          trends: {
            direction: "declining",
            confidence: 78,
          },
        },
        gameConditions: {
          penetration: 75,
          shuffleFrequency: "Standard",
          dealerTraining: "Professional",
          floorSupervision: "Moderate",
          backoffFrequency: 2,
        },
        surveillance: {
          level: "Moderate",
          technology: ["Facial Recognition", "RFID Chips", "Eye-in-Sky"],
          coverage: ["All Tables", "Entrances", "Cashier"],
          countermeasures: ["Shuffle Tracking", "Bet Spread Monitoring", "Play Analysis"],
        },
        recentActivity: initialReports.filter((r) => r.casino === "Bellagio"),
      },
      {
        id: "mount-airy-profile",
        name: "Mount Airy Casino Resort",
        location: "Mount Pocono, PA",
        coordinates: { lat: 41.2896, lng: -75.7396 },
        intelligence: {
          heatLevel: "Green",
          lastUpdate: new Date(),
          reportCount: 3,
          reliability: 95,
          trends: {
            direction: "stable",
            confidence: 90,
          },
        },
        gameConditions: {
          penetration: 75,
          shuffleFrequency: "Standard",
          dealerTraining: "Professional",
          floorSupervision: "Light",
          backoffFrequency: 0,
        },
        surveillance: {
          level: "Light",
          technology: ["Standard Procedures"],
          coverage: ["All Tables"],
          countermeasures: ["Minimal Pit Boss Presence"],
        },
        recentActivity: initialReports.filter((r) => r.casino === "Mount Airy Casino Resort"),
      },
    ]

    setReports(initialReports)
    setProfiles(initialProfiles)

    // Simulate real-time updates
    if (autoRefresh) {
      const interval = setInterval(() => {
        if (Math.random() < 0.2) {
          // 20% chance every 30 seconds
          const casinos = ["Caesars Palace", "Wynn", "Venetian", "Paris", "MGM Grand", "Mount Airy Casino Resort"]
          const types = ["conditions", "heat", "surveillance", "policy"] as const
          const severities = ["info", "warning", "critical"] as const

          const newIntelReport: IntelligenceReport = {
            id: `intel-${Date.now()}`,
            casino: casinos[Math.floor(Math.random() * casinos.length)],
            location: "Las Vegas, NV",
            reportType: types[Math.floor(Math.random() * types.length)],
            severity: severities[Math.floor(Math.random() * severities.length)],
            timestamp: new Date(),
            reporter: "AutoIntel_System",
            verified: false,
            title: "Automated Intelligence Update",
            description: "System-generated intelligence report based on network monitoring.",
            tags: ["automated", "system"],
            upvotes: 0,
            downvotes: 0,
          }

          setReports((prev) => [newIntelReport, ...prev.slice(0, 49)])
        }
      }, 30000)

      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.casino.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSeverity = filterSeverity === "all" || report.severity === filterSeverity
    const matchesType = filterType === "all" || report.reportType === filterType

    return matchesSearch && matchesSeverity && matchesType
  })

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "border-red-500 bg-red-50"
      case "warning":
        return "border-yellow-500 bg-yellow-50"
      case "info":
        return "border-blue-500 bg-blue-50"
      default:
        return "border-gray-300 bg-gray-50"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "conditions":
        return <Activity className="h-4 w-4" />
      case "heat":
        return <TrendingUp className="h-4 w-4" />
      case "surveillance":
        return <Eye className="h-4 w-4" />
      case "policy":
        return <Bell className="h-4 w-4" />
      case "personnel":
        return <Users className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const submitReport = () => {
    if (!newReport.casino || !newReport.title || !newReport.description) return

    const report: IntelligenceReport = {
      id: `user-${Date.now()}`,
      casino: newReport.casino,
      location: "User Submitted",
      reportType: newReport.reportType as any,
      severity: "info",
      timestamp: new Date(),
      reporter: "Anonymous_User",
      verified: false,
      title: newReport.title,
      description: newReport.description,
      tags: newReport.tags
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t),
      upvotes: 0,
      downvotes: 0,
    }

    setReports([report, ...reports])
    setNewReport({ casino: "", reportType: "conditions", title: "", description: "", tags: "" })
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Casino Intelligence Network</h2>
        <p className="text-lg text-muted-foreground">Real-time intelligence from the advantage play community</p>
      </div>

      {/* Network Status Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Database className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Active Reports</p>
                <p className="text-2xl font-bold text-blue-600">{reports.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Verified Intel</p>
                <p className="text-2xl font-bold text-green-600">{reports.filter((r) => r.verified).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Critical Alerts</p>
                <p className="text-2xl font-bold text-red-600">
                  {reports.filter((r) => r.severity === "critical").length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Network Size</p>
                <p className="text-2xl font-bold text-purple-600">2,847</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="live-feed">Live Feed</TabsTrigger>
          <TabsTrigger value="casino-profiles">Casino Profiles</TabsTrigger>
          <TabsTrigger value="submit-intel">Submit Intel</TabsTrigger>
          <TabsTrigger value="network-map">Network Map</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="live-feed" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search intelligence reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severity</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="info">Info</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="conditions">Conditions</SelectItem>
                      <SelectItem value="heat">Heat</SelectItem>
                      <SelectItem value="surveillance">Surveillance</SelectItem>
                      <SelectItem value="policy">Policy</SelectItem>
                      <SelectItem value="personnel">Personnel</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant={autoRefresh ? "default" : "outline"}
                    onClick={() => setAutoRefresh(!autoRefresh)}
                    size="sm"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Auto Refresh
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Intelligence Feed */}
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card key={report.id} className={`border-l-4 ${getSeverityColor(report.severity)}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{getTypeIcon(report.reportType)}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">{report.title}</h4>
                          {report.verified && (
                            <Badge variant="default" className="text-xs">
                              Verified
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-xs capitalize">
                            {report.severity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>
                              {report.casino}, {report.location}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{report.timestamp.toLocaleString()}</span>
                          </div>
                          <span>by {report.reporter}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="text-green-600">
                        ↑ {report.upvotes}
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        ↓ {report.downvotes}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-3">{report.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {report.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="casino-profiles" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {profiles.map((profile) => (
              <Card key={profile.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {profile.name}
                        <div
                          className={`w-3 h-3 rounded-full ${
                            profile.intelligence.heatLevel === "Green"
                              ? "bg-green-500"
                              : profile.intelligence.heatLevel === "Yellow"
                                ? "bg-yellow-500"
                                : profile.intelligence.heatLevel === "Orange"
                                  ? "bg-orange-500"
                                  : "bg-red-500"
                          }`}
                        />
                      </CardTitle>
                      <p className="text-muted-foreground">{profile.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Reliability</div>
                      <div className="text-lg font-bold">{profile.intelligence.reliability}%</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium">Heat Level:</span>
                      <Badge variant="outline" className="ml-2">
                        {profile.intelligence.heatLevel}
                      </Badge>
                    </div>
                    <div>
                      <span className="font-medium">Reports:</span>
                      <span className="ml-2">{profile.intelligence.reportCount}</span>
                    </div>
                    <div>
                      <span className="font-medium">Surveillance:</span>
                      <span className="ml-2">{profile.surveillance.level}</span>
                    </div>
                    <div>
                      <span className="font-medium">Trend:</span>
                      <span
                        className={`ml-2 ${
                          profile.intelligence.trends.direction === "improving"
                            ? "text-green-600"
                            : profile.intelligence.trends.direction === "declining"
                              ? "text-red-600"
                              : "text-gray-600"
                        }`}
                      >
                        {profile.intelligence.trends.direction}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Game Conditions</h5>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>Penetration: {profile.gameConditions.penetration}%</div>
                      <div>Shuffle: {profile.gameConditions.shuffleFrequency}</div>
                      <div>Dealers: {profile.gameConditions.dealerTraining}</div>
                      <div>Supervision: {profile.gameConditions.floorSupervision}</div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Surveillance Technology</h5>
                    <div className="flex flex-wrap gap-1">
                      {profile.surveillance.technology.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="submit-intel" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Submit Intelligence Report</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  placeholder="Casino Name"
                  value={newReport.casino}
                  onChange={(e) => setNewReport({ ...newReport, casino: e.target.value })}
                />
                <Select
                  value={newReport.reportType}
                  onValueChange={(value) => setNewReport({ ...newReport, reportType: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Report Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conditions">Game Conditions</SelectItem>
                    <SelectItem value="heat">Heat Level</SelectItem>
                    <SelectItem value="surveillance">Surveillance</SelectItem>
                    <SelectItem value="policy">Policy Change</SelectItem>
                    <SelectItem value="personnel">Personnel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Input
                placeholder="Report Title"
                value={newReport.title}
                onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
              />
              <textarea
                className="w-full px-3 py-2 border rounded-md"
                rows={4}
                placeholder="Detailed description of conditions, changes, or observations..."
                value={newReport.description}
                onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
              />
              <Input
                placeholder="Tags (comma separated)"
                value={newReport.tags}
                onChange={(e) => setNewReport({ ...newReport, tags: e.target.value })}
              />
              <Button onClick={submitReport} className="w-full">
                Submit Intelligence Report
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Provide accurate, first-hand observations only</p>
                <p>• Include specific details about game conditions and surveillance</p>
                <p>• Respect casino staff and other players</p>
                <p>• Use appropriate tags for better categorization</p>
                <p>• Reports are reviewed by community moderators</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="network-map" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Intelligence Network Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Globe className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Global Intelligence Network</h3>
                  <p className="text-muted-foreground mb-4">
                    Real-time coverage of {profiles.length} major casino properties
                  </p>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">2,847</div>
                      <div className="text-muted-foreground">Active Agents</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">94%</div>
                      <div className="text-muted-foreground">Coverage Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Volume Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Today:</span>
                    <span className="font-medium">47 reports</span>
                  </div>
                  <div className="flex justify-between">
                    <span>This Week:</span>
                    <span className="font-medium">312 reports</span>
                  </div>
                  <div className="flex justify-between">
                    <span>This Month:</span>
                    <span className="font-medium">1,247 reports</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Verification Rate:</span>
                    <span className="font-medium text-green-600">87%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Heat Level Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <span>Green</span>
                    </div>
                    <span className="font-medium">34%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <span>Yellow</span>
                    </div>
                    <span className="font-medium">41%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      <span>Orange</span>
                    </div>
                    <span className="font-medium">19%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <span>Red</span>
                    </div>
                    <span className="font-medium">6%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Contributors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>VegasIntel_Pro</span>
                    <Badge variant="default">127 reports</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>AP_Network</span>
                    <Badge variant="default">89 reports</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>EastCoast_Observer</span>
                    <Badge variant="default">76 reports</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>TribalWatch</span>
                    <Badge variant="default">54 reports</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
