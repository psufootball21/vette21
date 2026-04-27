"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { DollarSign, TrendingUp, AlertTriangle, BarChart3 } from "lucide-react"

interface GameParameters {
  bankroll: number
  minBet: number
  maxBet: number
  hoursPerSession: number
  sessionsPerWeek: number
  penetration: number
  decks: number
  rules: string
}

interface SessionData {
  session: number
  hours: number
  expectedValue: number
  actualValue: number
  cumulativeEV: number
  cumulativeAV: number
}

export default function EVAVGraph() {
  const [gameParams, setGameParams] = useState<GameParameters>({
    bankroll: 10000,
    minBet: 25,
    maxBet: 500,
    hoursPerSession: 4,
    sessionsPerWeek: 3,
    penetration: 75,
    decks: 6,
    rules: "vegas-strip",
  })

  const [sessions, setSessions] = useState<SessionData[]>([])
  const [newSessionAV, setNewSessionAV] = useState("")

  // Calculate hourly EV based on parameters
  const hourlyEV = useMemo(() => {
    const baseAdvantage = 1.0 // Base 1% advantage with Hi-Lo
    const penetrationBonus = (gameParams.penetration - 50) * 0.01
    const ruleAdjustment = gameParams.rules === "vegas-strip" ? 0 : gameParams.rules === "downtown" ? -0.2 : 0.1

    const totalAdvantage = baseAdvantage + penetrationBonus + ruleAdjustment
    const avgBet = (gameParams.minBet + gameParams.maxBet) / 3
    const handsPerHour = 80

    return handsPerHour * avgBet * (totalAdvantage / 100)
  }, [gameParams])

  // Calculate risk metrics
  const riskMetrics = useMemo(() => {
    const kelly = 0.04 // Approximate Kelly for 1% advantage
    const optimalBet = gameParams.bankroll * kelly
    const actualMaxBet = gameParams.maxBet
    const overbetting = actualMaxBet / optimalBet

    const riskOfRuin =
      overbetting > 2
        ? Math.min(50, 10 * overbetting)
        : overbetting > 1.5
          ? Math.min(25, 5 * overbetting)
          : Math.max(0.5, 2 / overbetting)

    return {
      kelly: kelly * 100,
      optimalBet,
      overbetting,
      riskOfRuin,
    }
  }, [gameParams])

  const addSession = () => {
    if (!newSessionAV) return

    const sessionNumber = sessions.length + 1
    const expectedValue = gameParams.hoursPerSession * hourlyEV
    const actualValue = Number.parseFloat(newSessionAV)

    const cumulativeEV = sessions.reduce((sum, s) => sum + s.expectedValue, 0) + expectedValue
    const cumulativeAV = sessions.reduce((sum, s) => sum + s.actualValue, 0) + actualValue

    const newSession: SessionData = {
      session: sessionNumber,
      hours: gameParams.hoursPerSession,
      expectedValue,
      actualValue,
      cumulativeEV,
      cumulativeAV,
    }

    setSessions([...sessions, newSession])
    setNewSessionAV("")
  }

  // Generate graph data with projections
  const graphData = useMemo(() => {
    const data = sessions.map((session) => ({
      session: session.session,
      expectedValue: session.cumulativeEV,
      actualValue: session.cumulativeAV,
      hours: session.session * gameParams.hoursPerSession,
    }))

    // Add projected sessions
    const currentEV = sessions.length > 0 ? sessions[sessions.length - 1].cumulativeEV : 0
    const currentAV = sessions.length > 0 ? sessions[sessions.length - 1].cumulativeAV : 0

    for (let i = 1; i <= 20; i++) {
      const projectedSession = sessions.length + i
      const projectedEV = currentEV + i * gameParams.hoursPerSession * hourlyEV

      data.push({
        session: projectedSession,
        expectedValue: projectedEV,
        actualValue: null,
        hours: projectedSession * gameParams.hoursPerSession,
        projected: true,
      })
    }

    return data
  }, [sessions, gameParams, hourlyEV])

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">EV/AV Performance Graph</h2>
        <p className="text-lg text-muted-foreground">Track your expected value vs actual value over time</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <p className="text-2xl font-bold text-red-600">{riskMetrics.riskOfRuin.toFixed(1)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total EV</p>
                <p className="text-2xl font-bold text-blue-600">
                  ${sessions.reduce((sum, s) => sum + s.expectedValue, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total AV</p>
                <p className="text-2xl font-bold text-purple-600">
                  ${sessions.reduce((sum, s) => sum + s.actualValue, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Game Parameters */}
      <Card>
        <CardHeader>
          <CardTitle>Game Parameters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="bankroll">Bankroll ($)</Label>
              <Input
                type="number"
                value={gameParams.bankroll}
                onChange={(e) => setGameParams({ ...gameParams, bankroll: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="minBet">Min Bet ($)</Label>
              <Input
                type="number"
                value={gameParams.minBet}
                onChange={(e) => setGameParams({ ...gameParams, minBet: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="maxBet">Max Bet ($)</Label>
              <Input
                type="number"
                value={gameParams.maxBet}
                onChange={(e) => setGameParams({ ...gameParams, maxBet: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="hoursPerSession">Hours/Session</Label>
              <Input
                type="number"
                step="0.5"
                value={gameParams.hoursPerSession}
                onChange={(e) => setGameParams({ ...gameParams, hoursPerSession: Number.parseFloat(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="penetration">Penetration (%)</Label>
              <Input
                type="number"
                value={gameParams.penetration}
                onChange={(e) => setGameParams({ ...gameParams, penetration: Number.parseInt(e.target.value) })}
              />
            </div>
            <div>
              <Label htmlFor="decks">Decks</Label>
              <Select
                value={gameParams.decks.toString()}
                onValueChange={(value) => setGameParams({ ...gameParams, decks: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Single Deck</SelectItem>
                  <SelectItem value="2">Double Deck</SelectItem>
                  <SelectItem value="6">6 Decks</SelectItem>
                  <SelectItem value="8">8 Decks</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="rules">Game Rules</Label>
              <Select
                value={gameParams.rules}
                onValueChange={(value) => setGameParams({ ...gameParams, rules: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vegas-strip">Vegas Strip</SelectItem>
                  <SelectItem value="downtown">Downtown Vegas</SelectItem>
                  <SelectItem value="atlantic-city">Atlantic City</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* EV/AV Graph */}
      <Card>
        <CardHeader>
          <CardTitle>Expected Value vs Actual Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={graphData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="session" label={{ value: "Session Number", position: "insideBottom", offset: -5 }} />
                <YAxis label={{ value: "Cumulative Value ($)", angle: -90, position: "insideLeft" }} />
                <Tooltip
                  formatter={(value, name) => [
                    typeof value === "number" ? `$${value.toFixed(2)}` : "N/A",
                    name === "expectedValue" ? "Expected Value" : "Actual Value",
                  ]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="expectedValue"
                  stroke="#22c55e"
                  strokeWidth={2}
                  name="Expected Value"
                  strokeDasharray="5 5"
                />
                <Line
                  type="monotone"
                  dataKey="actualValue"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Actual Value"
                  connectNulls={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Add Session */}
      <Card>
        <CardHeader>
          <CardTitle>Add Session Result</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="actualValue">Actual Value ($)</Label>
              <Input
                type="number"
                value={newSessionAV}
                onChange={(e) => setNewSessionAV(e.target.value)}
                placeholder="Enter session result"
              />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                Expected: ${(gameParams.hoursPerSession * hourlyEV).toFixed(2)}
              </p>
              <Button onClick={addSession} disabled={!newSessionAV}>
                Add Session
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Session History */}
      {sessions.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Session History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {sessions.map((session) => (
                <div key={session.session} className="flex justify-between items-center p-3 border rounded">
                  <div className="flex space-x-4">
                    <span className="font-medium">Session {session.session}</span>
                    <span>{session.hours}h</span>
                  </div>
                  <div className="flex space-x-4">
                    <span className="text-green-600">EV: ${session.expectedValue.toFixed(2)}</span>
                    <span className="text-blue-600">AV: ${session.actualValue.toFixed(2)}</span>
                    <span className={session.actualValue > session.expectedValue ? "text-green-600" : "text-red-600"}>
                      {session.actualValue > session.expectedValue ? "+" : ""}$
                      {(session.actualValue - session.expectedValue).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
