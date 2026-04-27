"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { AlertTriangle, DollarSign, Clock, Target, BarChart3 } from "lucide-react"

interface GameRules {
  decks: number
  s17: boolean
  das: boolean
  surrender: boolean
  doubleAfter: string
  penetration: number
  wonging: boolean
  backCounting: boolean
  holeCard: boolean
  european: boolean
  countingSystem?: string
}

interface BettingParams {
  bankroll: number
  minBet: number
  maxBet: number
  spreadType: string
  countingSystem: string
  wonging: boolean
  teamPlay: boolean
  hoursPerSession: number
  sessionsPerWeek: number
}

interface SessionData {
  date: string
  hours: number
  actualValue: number
  expectedValue: number
  handsPlayed: number
  bankroll: number
}

const defaultRules: GameRules = {
  decks: 6,
  s17: true,
  das: true,
  surrender: true,
  doubleAfter: "any2",
  penetration: 75,
  wonging: false,
  backCounting: false,
  holeCard: true,
  european: false,
}

const defaultBetting: BettingParams = {
  bankroll: 10000,
  minBet: 25,
  maxBet: 500,
  spreadType: "1-20",
  countingSystem: "Hi-Lo",
  wonging: false,
  teamPlay: false,
  hoursPerSession: 4,
  sessionsPerWeek: 3,
}

export function APBettingSoftware() {
  const [gameRules, setGameRules] = useState<GameRules>(defaultRules)
  const [bettingParams, setBettingParams] = useState<BettingParams>(defaultBetting)
  const [sessions, setSessions] = useState<SessionData[]>([])
  const [newSession, setNewSession] = useState({
    hours: "",
    actualValue: "",
    handsPlayed: "",
  })
  const [activeTab, setActiveTab] = useState("rules")

  // Calculate house edge based on rules
  const houseEdge = useMemo(() => {
    let edge = 0.5 // Base house edge

    // Deck adjustments
    if (gameRules.decks === 1) edge -= 0.02
    else if (gameRules.decks === 2) edge -= 0.01
    else if (gameRules.decks === 8) edge += 0.02

    // Rule adjustments
    if (!gameRules.s17) edge += 0.22 // Dealer hits soft 17
    if (gameRules.das) edge -= 0.14 // Double after split
    if (gameRules.surrender) edge -= 0.08 // Late surrender
    if (gameRules.doubleAfter === "any2") edge -= 0.25
    else if (gameRules.doubleAfter === "9-11") edge += 0.09

    return Math.max(0, edge)
  }, [gameRules])

  // Calculate advantage based on counting system
  const playerAdvantage = useMemo(() => {
    const baseAdvantage =
      bettingParams.countingSystem === "Hi-Lo"
        ? 1.0
        : bettingParams.countingSystem === "Hi-Opt I"
          ? 0.9
          : bettingParams.countingSystem === "Hi-Opt II"
            ? 1.1
            : bettingParams.countingSystem === "Wong Halves"
              ? 1.2
              : 1.0

    const penetrationBonus = (gameRules.penetration - 50) * 0.01
    const wongingBonus = gameRules.wonging ? 0.3 : 0

    return baseAdvantage + penetrationBonus + wongingBonus - houseEdge
  }, [gameRules, houseEdge, bettingParams.countingSystem])

  // Calculate hourly EV
  const hourlyEV = useMemo(() => {
    const handsPerHour = gameRules.wonging ? 50 : 80
    const avgBet = (bettingParams.minBet + bettingParams.maxBet) / 3 // Weighted average
    return handsPerHour * avgBet * (playerAdvantage / 100)
  }, [gameRules, bettingParams, playerAdvantage])

  // Calculate Risk of Ruin
  const riskOfRuin = useMemo(() => {
    const kelly = playerAdvantage / 100 / 0.25 // Assuming 25% variance
    const optimalBet = bettingParams.bankroll * kelly
    const actualBet = bettingParams.maxBet
    const overbetting = actualBet / optimalBet

    if (overbetting > 2) return Math.min(95, 20 * overbetting)
    if (overbetting > 1.5) return Math.min(50, 10 * overbetting)
    if (overbetting > 1) return Math.min(25, 5 * overbetting)
    return Math.max(0.1, 2 / overbetting)
  }, [playerAdvantage, bettingParams])

  // Generate EV/AV graph data
  const graphData = useMemo(() => {
    const data = []
    let cumulativeEV = 0
    let cumulativeAV = 0

    sessions.forEach((session, index) => {
      cumulativeEV += session.expectedValue
      cumulativeAV += session.actualValue

      data.push({
        session: index + 1,
        expectedValue: cumulativeEV,
        actualValue: cumulativeAV,
        hours: sessions.slice(0, index + 1).reduce((sum, s) => sum + s.hours, 0),
      })
    })

    // Add projected data points
    const totalHours = data.length > 0 ? data[data.length - 1].hours : 0
    for (let i = 1; i <= 10; i++) {
      const projectedHours = totalHours + i * bettingParams.hoursPerSession
      const projectedEV = cumulativeEV + i * bettingParams.hoursPerSession * hourlyEV

      data.push({
        session: sessions.length + i,
        expectedValue: projectedEV,
        actualValue: null,
        hours: projectedHours,
        projected: true,
      })
    }

    return data
  }, [sessions, hourlyEV, bettingParams])

  const addSession = () => {
    if (newSession.hours && newSession.actualValue && newSession.handsPlayed) {
      const hours = Number.parseFloat(newSession.hours)
      const expectedValue = hours * hourlyEV

      const session: SessionData = {
        date: new Date().toISOString().split("T")[0],
        hours,
        actualValue: Number.parseFloat(newSession.actualValue),
        expectedValue,
        handsPlayed: Number.parseInt(newSession.handsPlayed),
        bankroll: bettingParams.bankroll,
      }

      setSessions([...sessions, session])
      setNewSession({ hours: "", actualValue: "", handsPlayed: "" })
    }
  }

  const presetRules = {
    "Vegas Strip": { ...defaultRules, decks: 6, s17: true, das: true, surrender: true },
    "Downtown Vegas": { ...defaultRules, decks: 6, s17: false, das: true, surrender: false },
    "Atlantic City": { ...defaultRules, decks: 8, s17: true, das: true, surrender: true },
    European: { ...defaultRules, decks: 6, s17: true, das: false, surrender: false, european: true },
    "Single Deck": { ...defaultRules, decks: 1, s17: false, das: false, surrender: false },
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">AP Betting Software</h1>
        <p className="text-lg text-muted-foreground">Professional Blackjack Analysis & Session Tracking</p>
      </div>

      {/* Key Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Hourly EV</p>
                <p className="text-2xl font-bold text-green-600">${hourlyEV.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-sm text-muted-foreground">Risk of Ruin</p>
                <p className="text-2xl font-bold text-red-600">{riskOfRuin.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Player Advantage</p>
                <p className="text-2xl font-bold text-blue-600">{playerAdvantage.toFixed(2)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Hours</p>
                <p className="text-2xl font-bold text-purple-600">
                  {sessions.reduce((sum, s) => sum + s.hours, 0).toFixed(1)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="rules">Game Rules</TabsTrigger>
          <TabsTrigger value="betting">Betting Setup</TabsTrigger>
          <TabsTrigger value="graph">EV/AV Graph</TabsTrigger>
          <TabsTrigger value="sessions">Session Tracking</TabsTrigger>
        </TabsList>

        <TabsContent value="rules" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Game Rules Configuration</CardTitle>
              <div className="flex flex-wrap gap-2">
                {Object.entries(presetRules).map(([name, rules]) => (
                  <Button key={name} variant="outline" size="sm" onClick={() => setGameRules(rules)}>
                    {name}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="decks">Number of Decks</Label>
                <Select
                  value={gameRules.decks.toString()}
                  onValueChange={(value) => setGameRules({ ...gameRules, decks: Number.parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Single Deck</SelectItem>
                    <SelectItem value="2">Double Deck</SelectItem>
                    <SelectItem value="4">4 Decks</SelectItem>
                    <SelectItem value="6">6 Decks</SelectItem>
                    <SelectItem value="8">8 Decks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="s17">Dealer Stands on Soft 17</Label>
                <Select
                  value={gameRules.s17.toString()}
                  onValueChange={(value) => setGameRules({ ...gameRules, s17: value === "true" })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Yes (S17)</SelectItem>
                    <SelectItem value="false">No (H17)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="das">Double After Split</Label>
                <Select
                  value={gameRules.das.toString()}
                  onValueChange={(value) => setGameRules({ ...gameRules, das: value === "true" })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Allowed</SelectItem>
                    <SelectItem value="false">Not Allowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="surrender">Late Surrender</Label>
                <Select
                  value={gameRules.surrender.toString()}
                  onValueChange={(value) => setGameRules({ ...gameRules, surrender: value === "true" })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Allowed</SelectItem>
                    <SelectItem value="false">Not Allowed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="doubleAfter">Double Down On</Label>
                <Select
                  value={gameRules.doubleAfter}
                  onValueChange={(value) => setGameRules({ ...gameRules, doubleAfter: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="any2">Any 2 Cards</SelectItem>
                    <SelectItem value="9-11">9, 10, 11 Only</SelectItem>
                    <SelectItem value="10-11">10, 11 Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="penetration">Penetration (%)</Label>
                <Input
                  type="number"
                  value={gameRules.penetration}
                  onChange={(e) => setGameRules({ ...gameRules, penetration: Number.parseInt(e.target.value) })}
                  min="50"
                  max="95"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Game Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">House Edge</p>
                  <p className="text-2xl font-bold text-red-600">{houseEdge.toFixed(3)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Player Advantage</p>
                  <p className="text-2xl font-bold text-green-600">{playerAdvantage.toFixed(3)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Game Rating</p>
                  <Badge
                    variant={playerAdvantage > 1 ? "default" : playerAdvantage > 0.5 ? "secondary" : "destructive"}
                  >
                    {playerAdvantage > 1 ? "Excellent" : playerAdvantage > 0.5 ? "Good" : "Poor"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="betting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Betting Parameters</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bankroll">Bankroll ($)</Label>
                <Input
                  type="number"
                  value={bettingParams.bankroll}
                  onChange={(e) => setBettingParams({ ...bettingParams, bankroll: Number.parseInt(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor="minBet">Minimum Bet ($)</Label>
                <Input
                  type="number"
                  value={bettingParams.minBet}
                  onChange={(e) => setBettingParams({ ...bettingParams, minBet: Number.parseInt(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor="maxBet">Maximum Bet ($)</Label>
                <Input
                  type="number"
                  value={bettingParams.maxBet}
                  onChange={(e) => setBettingParams({ ...bettingParams, maxBet: Number.parseInt(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor="countingSystem">Counting System</Label>
                <Select
                  value={bettingParams.countingSystem}
                  onValueChange={(value) => setBettingParams({ ...bettingParams, countingSystem: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hi-Lo">Hi-Lo</SelectItem>
                    <SelectItem value="Hi-Opt I">Hi-Opt I</SelectItem>
                    <SelectItem value="Hi-Opt II">Hi-Opt II</SelectItem>
                    <SelectItem value="Wong Halves">Wong Halves</SelectItem>
                    <SelectItem value="Zen Count">Zen Count</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="hoursPerSession">Hours per Session</Label>
                <Input
                  type="number"
                  value={bettingParams.hoursPerSession}
                  onChange={(e) =>
                    setBettingParams({ ...bettingParams, hoursPerSession: Number.parseFloat(e.target.value) })
                  }
                  step="0.5"
                />
              </div>

              <div>
                <Label htmlFor="sessionsPerWeek">Sessions per Week</Label>
                <Input
                  type="number"
                  value={bettingParams.sessionsPerWeek}
                  onChange={(e) =>
                    setBettingParams({ ...bettingParams, sessionsPerWeek: Number.parseInt(e.target.value) })
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Betting Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Bet Spread</p>
                  <p className="text-xl font-bold">1-{Math.round(bettingParams.maxBet / bettingParams.minBet)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Kelly %</p>
                  <p className="text-xl font-bold">{((playerAdvantage / 100 / 0.25) * 100).toFixed(1)}%</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Weekly EV</p>
                  <p className="text-xl font-bold text-green-600">
                    ${(hourlyEV * bettingParams.hoursPerSession * bettingParams.sessionsPerWeek).toFixed(2)}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Monthly EV</p>
                  <p className="text-xl font-bold text-green-600">
                    ${(hourlyEV * bettingParams.hoursPerSession * bettingParams.sessionsPerWeek * 4.33).toFixed(2)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="graph" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Expected Value vs Actual Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={graphData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hours" label={{ value: "Hours Played", position: "insideBottom", offset: -5 }} />
                    <YAxis label={{ value: "Value ($)", angle: -90, position: "insideLeft" }} />
                    <Tooltip
                      formatter={(value, name) => [
                        typeof value === "number" ? `$${value.toFixed(2)}` : "N/A",
                        name === "expectedValue" ? "Expected Value" : "Actual Value",
                      ]}
                      labelFormatter={(hours) => `Hours: ${hours}`}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="expectedValue"
                      stroke="#22c55e"
                      strokeWidth={2}
                      name="Expected Value"
                      connectNulls={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="actualValue"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Actual Value"
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {sessions.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Total Expected</p>
                    <p className="text-2xl font-bold text-green-600">
                      ${sessions.reduce((sum, s) => sum + s.expectedValue, 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Total Actual</p>
                    <p className="text-2xl font-bold text-blue-600">
                      ${sessions.reduce((sum, s) => sum + s.actualValue, 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Variance</p>
                    <p className="text-2xl font-bold">
                      $
                      {(
                        sessions.reduce((sum, s) => sum + s.actualValue, 0) -
                        sessions.reduce((sum, s) => sum + s.expectedValue, 0)
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-center text-muted-foreground">
                  No session data available. Add sessions to see performance.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sessions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add New Session</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="sessionHours">Hours Played</Label>
                  <Input
                    type="number"
                    step="0.5"
                    value={newSession.hours}
                    onChange={(e) => setNewSession({ ...newSession, hours: e.target.value })}
                    placeholder="4.0"
                  />
                </div>
                <div>
                  <Label htmlFor="actualValue">Actual Value ($)</Label>
                  <Input
                    type="number"
                    value={newSession.actualValue}
                    onChange={(e) => setNewSession({ ...newSession, actualValue: e.target.value })}
                    placeholder="150"
                  />
                </div>
                <div>
                  <Label htmlFor="handsPlayed">Hands Played</Label>
                  <Input
                    type="number"
                    value={newSession.handsPlayed}
                    onChange={(e) => setNewSession({ ...newSession, handsPlayed: e.target.value })}
                    placeholder="320"
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={addSession} className="w-full">
                    Add Session
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
            </CardHeader>
            <CardContent>
              {sessions.length > 0 ? (
                <div className="space-y-2">
                  {sessions.map((session, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded">
                      <div className="flex space-x-4">
                        <span className="font-medium">{session.date}</span>
                        <span>{session.hours}h</span>
                        <span>{session.handsPlayed} hands</span>
                      </div>
                      <div className="flex space-x-4">
                        <span className="text-green-600">EV: ${session.expectedValue.toFixed(2)}</span>
                        <span className="text-blue-600">AV: ${session.actualValue.toFixed(2)}</span>
                        <span
                          className={session.actualValue > session.expectedValue ? "text-green-600" : "text-red-600"}
                        >
                          {session.actualValue > session.expectedValue ? "+" : ""}$
                          {(session.actualValue - session.expectedValue).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-muted-foreground">No sessions recorded yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default APBettingSoftware
