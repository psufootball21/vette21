"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { Calculator, Play, RotateCcw } from "lucide-react"

interface SimulationParams {
  bankroll: number
  minBet: number
  maxBet: number
  countingSystem: string
  gameRules: string
  penetration: number
  handsPerHour: number
  sessions: number
  hoursPerSession: number
}

interface SimulationResult {
  finalBankroll: number
  totalHands: number
  winRate: number
  hourlyEV: number
  standardDeviation: number
  riskOfRuin: number
  maxDrawdown: number
}

export default function BankrollManagement() {
  const [params, setParams] = useState<SimulationParams>({
    bankroll: 10000,
    minBet: 25,
    maxBet: 500,
    countingSystem: "Hi-Lo",
    gameRules: "vegas-strip",
    penetration: 75,
    handsPerHour: 80,
    sessions: 1000,
    hoursPerSession: 4,
  })

  const [simulationRunning, setSimulationRunning] = useState(false)
  const [simulationProgress, setSimulationProgress] = useState(0)
  const [results, setResults] = useState<SimulationResult[]>([])
  const [activeTab, setActiveTab] = useState("setup")

  // Calculate theoretical metrics
  const theoreticalMetrics = useMemo(() => {
    const baseAdvantage =
      params.countingSystem === "Hi-Lo"
        ? 1.0
        : params.countingSystem === "Hi-Opt I"
          ? 0.9
          : params.countingSystem === "Hi-Opt II"
            ? 1.1
            : params.countingSystem === "Wong Halves"
              ? 1.2
              : 1.0

    const penetrationBonus = (params.penetration - 50) * 0.01
    const ruleAdjustment = params.gameRules === "vegas-strip" ? 0 : params.gameRules === "downtown" ? -0.2 : 0.1

    const totalAdvantage = baseAdvantage + penetrationBonus + ruleAdjustment
    const avgBet = (params.minBet + params.maxBet) / 3
    const hourlyEV = params.handsPerHour * avgBet * (totalAdvantage / 100)

    const kelly = totalAdvantage / 100 / 0.25 // Assuming 25% variance
    const optimalBet = params.bankroll * kelly
    const actualBet = params.maxBet
    const overbetting = actualBet / optimalBet

    const riskOfRuin =
      overbetting > 2
        ? Math.min(95, 20 * overbetting)
        : overbetting > 1.5
          ? Math.min(50, 10 * overbetting)
          : overbetting > 1
            ? Math.min(25, 5 * overbetting)
            : Math.max(0.1, 2 / overbetting)

    return {
      advantage: totalAdvantage,
      hourlyEV,
      kelly: kelly * 100,
      optimalBet,
      overbetting,
      riskOfRuin,
      standardDeviation: Math.sqrt(params.handsPerHour) * avgBet * 1.1,
    }
  }, [params])

  const runSimulation = async () => {
    setSimulationRunning(true)
    setSimulationProgress(0)
    setResults([])

    const batchSize = 50
    const totalBatches = Math.ceil(params.sessions / batchSize)

    for (let batch = 0; batch < totalBatches; batch++) {
      const batchResults: SimulationResult[] = []
      const currentBatchSize = Math.min(batchSize, params.sessions - batch * batchSize)

      for (let i = 0; i < currentBatchSize; i++) {
        // Simulate session
        const result = simulateSession()
        batchResults.push(result)
      }

      setResults((prev) => [...prev, ...batchResults])
      setSimulationProgress(((batch + 1) / totalBatches) * 100)

      // Allow UI to update
      await new Promise((resolve) => setTimeout(resolve, 100))
    }

    setSimulationRunning(false)
  }

  const simulateSession = (): SimulationResult => {
    let bankroll = params.bankroll
    let totalHands = 0
    let wins = 0
    let totalWinnings = 0
    let maxDrawdown = 0
    let peakBankroll = bankroll

    const totalSessionHours = params.hoursPerSession
    const handsToPlay = totalSessionHours * params.handsPerHour

    for (let hand = 0; hand < handsToPlay; hand++) {
      totalHands++

      // Simulate true count (simplified)
      const trueCount = Math.floor(Math.random() * 11) - 5 // -5 to +5

      // Determine bet size based on true count
      let betSize = params.minBet
      if (trueCount >= 2) {
        betSize = Math.min(params.maxBet, params.minBet * Math.max(1, trueCount))
      }

      // Simulate hand outcome
      const advantage = theoreticalMetrics.advantage / 100
      const winProbability = 0.43 + trueCount * 0.005 // Base 43% + count adjustment
      const isWin = Math.random() < winProbability

      if (isWin) {
        wins++
        const payout = Math.random() < 0.05 ? betSize * 1.5 : betSize // 5% blackjack chance
        bankroll += payout
        totalWinnings += payout
      } else {
        bankroll -= betSize
        totalWinnings -= betSize
      }

      // Track drawdown
      if (bankroll > peakBankroll) {
        peakBankroll = bankroll
      }
      const currentDrawdown = peakBankroll - bankroll
      if (currentDrawdown > maxDrawdown) {
        maxDrawdown = currentDrawdown
      }

      // Risk of ruin check
      if (bankroll <= 0) {
        bankroll = 0
        break
      }
    }

    return {
      finalBankroll: bankroll,
      totalHands,
      winRate: (wins / totalHands) * 100,
      hourlyEV: totalWinnings / totalSessionHours,
      standardDeviation: ((Math.sqrt(totalHands) * (params.minBet + params.maxBet)) / 2) * 1.1,
      riskOfRuin: bankroll <= 0 ? 100 : 0,
      maxDrawdown,
    }
  }

  const resetSimulation = () => {
    setSimulationRunning(false)
    setSimulationProgress(0)
    setResults([])
  }

  // Calculate aggregate results
  const aggregateResults = useMemo(() => {
    if (results.length === 0) return null

    const avgFinalBankroll = results.reduce((sum, r) => sum + r.finalBankroll, 0) / results.length
    const avgHourlyEV = results.reduce((sum, r) => sum + r.hourlyEV, 0) / results.length
    const avgWinRate = results.reduce((sum, r) => sum + r.winRate, 0) / results.length
    const ruinedSessions = results.filter((r) => r.finalBankroll <= 0).length
    const riskOfRuin = (ruinedSessions / results.length) * 100
    const avgMaxDrawdown = results.reduce((sum, r) => sum + r.maxDrawdown, 0) / results.length

    return {
      avgFinalBankroll,
      avgHourlyEV,
      avgWinRate,
      riskOfRuin,
      avgMaxDrawdown,
      totalSessions: results.length,
    }
  }, [results])

  // Generate chart data
  const chartData = useMemo(() => {
    if (results.length === 0) return []

    const bins = 20
    const minBankroll = Math.min(...results.map((r) => r.finalBankroll))
    const maxBankroll = Math.max(...results.map((r) => r.finalBankroll))
    const binSize = (maxBankroll - minBankroll) / bins

    const histogram = Array(bins)
      .fill(0)
      .map((_, i) => ({
        range: `$${Math.round(minBankroll + i * binSize)}`,
        count: 0,
        percentage: 0,
      }))

    results.forEach((result) => {
      const binIndex = Math.min(Math.floor((result.finalBankroll - minBankroll) / binSize), bins - 1)
      histogram[binIndex].count++
    })

    histogram.forEach((bin) => {
      bin.percentage = (bin.count / results.length) * 100
    })

    return histogram
  }, [results])

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Bankroll Management</h2>
        <p className="text-lg text-muted-foreground">Advanced Monte Carlo simulation and risk analysis tools</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="setup">Setup</TabsTrigger>
          <TabsTrigger value="simulation">Simulation</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Simulation Parameters</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="bankroll">Bankroll ($)</Label>
                <Input
                  type="number"
                  value={params.bankroll}
                  onChange={(e) => setParams({ ...params, bankroll: Number.parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="minBet">Min Bet ($)</Label>
                <Input
                  type="number"
                  value={params.minBet}
                  onChange={(e) => setParams({ ...params, minBet: Number.parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="maxBet">Max Bet ($)</Label>
                <Input
                  type="number"
                  value={params.maxBet}
                  onChange={(e) => setParams({ ...params, maxBet: Number.parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="countingSystem">Counting System</Label>
                <Select
                  value={params.countingSystem}
                  onValueChange={(value) => setParams({ ...params, countingSystem: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hi-Lo">Hi-Lo</SelectItem>
                    <SelectItem value="Hi-Opt I">Hi-Opt I</SelectItem>
                    <SelectItem value="Hi-Opt II">Hi-Opt II</SelectItem>
                    <SelectItem value="Wong Halves">Wong Halves</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="gameRules">Game Rules</Label>
                <Select value={params.gameRules} onValueChange={(value) => setParams({ ...params, gameRules: value })}>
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
              <div>
                <Label htmlFor="penetration">Penetration (%)</Label>
                <Input
                  type="number"
                  value={params.penetration}
                  onChange={(e) => setParams({ ...params, penetration: Number.parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="sessions">Sessions to Simulate</Label>
                <Input
                  type="number"
                  value={params.sessions}
                  onChange={(e) => setParams({ ...params, sessions: Number.parseInt(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="hoursPerSession">Hours per Session</Label>
                <Input
                  type="number"
                  step="0.5"
                  value={params.hoursPerSession}
                  onChange={(e) => setParams({ ...params, hoursPerSession: Number.parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="handsPerHour">Hands per Hour</Label>
                <Input
                  type="number"
                  value={params.handsPerHour}
                  onChange={(e) => setParams({ ...params, handsPerHour: Number.parseInt(e.target.value) })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Theoretical Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{theoreticalMetrics.advantage.toFixed(2)}%</div>
                  <div className="text-sm text-muted-foreground">Player Advantage</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">${theoreticalMetrics.hourlyEV.toFixed(2)}</div>
                  <div className="text-sm text-muted-foreground">Hourly EV</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{theoreticalMetrics.kelly.toFixed(1)}%</div>
                  <div className="text-sm text-muted-foreground">Kelly %</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">{theoreticalMetrics.riskOfRuin.toFixed(1)}%</div>
                  <div className="text-sm text-muted-foreground">Risk of Ruin</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="simulation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Monte Carlo Simulation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!simulationRunning && results.length === 0 && (
                <Button onClick={runSimulation} size="lg" className="w-full">
                  <Play className="h-4 w-4 mr-2" />
                  Start Simulation
                </Button>
              )}

              {simulationRunning && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Simulation Progress</span>
                    <span className="text-sm text-muted-foreground">{Math.round(simulationProgress)}% Complete</span>
                  </div>
                  <Progress value={simulationProgress} className="w-full" />
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Simulating {params.sessions} sessions...</p>
                  </div>
                </div>
              )}

              {results.length > 0 && (
                <div className="flex gap-2">
                  <Button onClick={runSimulation} disabled={simulationRunning}>
                    <Play className="h-4 w-4 mr-2" />
                    Run Again
                  </Button>
                  <Button onClick={resetSimulation} variant="outline">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {results.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Live Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.length}</div>
                    <div className="text-sm text-muted-foreground">Sessions Completed</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      ${aggregateResults?.avgHourlyEV.toFixed(2) || "0.00"}
                    </div>
                    <div className="text-sm text-muted-foreground">Avg Hourly EV</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-red-600">
                      {aggregateResults?.riskOfRuin.toFixed(1) || "0.0"}%
                    </div>
                    <div className="text-sm text-muted-foreground">Observed ROR</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="results" className="space-y-6">
          {aggregateResults && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Simulation Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        ${aggregateResults.avgFinalBankroll.toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Final Bankroll</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">${aggregateResults.avgHourlyEV.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Avg Hourly EV</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {aggregateResults.avgWinRate.toFixed(1)}%
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Win Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-red-600">{aggregateResults.riskOfRuin.toFixed(1)}%</div>
                      <div className="text-sm text-muted-foreground">Risk of Ruin</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-600">
                        ${aggregateResults.avgMaxDrawdown.toFixed(2)}
                      </div>
                      <div className="text-sm text-muted-foreground">Avg Max Drawdown</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-600">{aggregateResults.totalSessions}</div>
                      <div className="text-sm text-muted-foreground">Total Sessions</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Bankroll Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}%`, "Percentage"]} />
                        <Bar dataKey="percentage" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {!aggregateResults && (
            <Card>
              <CardContent className="text-center py-12">
                <Calculator className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No simulation data</h3>
                <p className="text-muted-foreground">Run a simulation to see detailed results and analysis</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Professional Analysis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Risk Assessment</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Kelly Criterion:</span>
                      <Badge variant={theoreticalMetrics.overbetting > 1.5 ? "destructive" : "default"}>
                        {theoreticalMetrics.overbetting > 1.5 ? "Overbetting" : "Conservative"}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Risk Level:</span>
                      <Badge
                        variant={
                          theoreticalMetrics.riskOfRuin > 10
                            ? "destructive"
                            : theoreticalMetrics.riskOfRuin > 5
                              ? "secondary"
                              : "default"
                        }
                      >
                        {theoreticalMetrics.riskOfRuin > 10
                          ? "High"
                          : theoreticalMetrics.riskOfRuin > 5
                            ? "Medium"
                            : "Low"}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Recommendations</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    {theoreticalMetrics.overbetting > 1.5 && <li>• Consider reducing maximum bet size</li>}
                    {theoreticalMetrics.riskOfRuin > 10 && <li>• Increase bankroll or reduce bet spread</li>}
                    {params.penetration < 70 && <li>• Seek games with better penetration</li>}
                    <li>• Optimal bet: ${theoreticalMetrics.optimalBet.toFixed(2)}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
