"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { useSessionTracker } from "@/hooks/use-session-tracker"
import { Play, Square, Trash2, TrendingUp, TrendingDown, DollarSign, Clock, Target } from "lucide-react"

export default function SessionTracker() {
  const { sessions, currentSession, startSession, endSession, updateCurrentSession, deleteSession, calculateStats } =
    useSessionTracker()

  const [startingBankroll, setStartingBankroll] = useState(1000)
  const [endingBankroll, setEndingBankroll] = useState(1000)
  const [casino, setCasino] = useState("")
  const [notes, setNotes] = useState("")
  const [gameRules, setGameRules] = useState({
    decks: 6,
    dealerStandsOn17: true,
    doubleAfterSplit: true,
    surrender: true,
    blackjackPayout: "3:2",
  })

  const stats = calculateStats()

  const handleStartSession = () => {
    if (!casino) {
      alert("Please enter a casino name")
      return
    }
    startSession(startingBankroll, casino, gameRules)
  }

  const handleEndSession = () => {
    endSession(endingBankroll, notes)
    setNotes("")
    setEndingBankroll(startingBankroll)
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Statistics Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stats.totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatCurrency(stats.totalProfit)}
            </div>
            <p className="text-xs text-muted-foreground">From {stats.totalSessions} sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.winRate.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.winRate / 100) * stats.totalSessions)} winning sessions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hourly Rate</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stats.hourlyRate >= 0 ? "text-green-600" : "text-red-600"}`}>
              {formatCurrency(stats.hourlyRate)}
            </div>
            <p className="text-xs text-muted-foreground">{stats.totalHours.toFixed(1)} hours played</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hands Played</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalHands.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Average {Math.round(stats.totalHands / stats.totalSessions || 0)} per session
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Session Control */}
      <Card>
        <CardHeader>
          <CardTitle>{currentSession ? "Active Session" : "Start New Session"}</CardTitle>
          <CardDescription>
            {currentSession ? "Track your current playing session" : "Begin tracking a new blackjack session"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!currentSession ? (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="casino">Casino</Label>
                  <Input
                    id="casino"
                    placeholder="e.g., Bellagio Las Vegas"
                    value={casino}
                    onChange={(e) => setCasino(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bankroll">Starting Bankroll</Label>
                  <Input
                    id="bankroll"
                    type="number"
                    value={startingBankroll}
                    onChange={(e) => setStartingBankroll(Number(e.target.value))}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="decks">Number of Decks</Label>
                  <Select
                    value={gameRules.decks.toString()}
                    onValueChange={(v) => setGameRules({ ...gameRules, decks: Number(v) })}
                  >
                    <SelectTrigger id="decks">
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

                <div className="space-y-2">
                  <Label htmlFor="payout">Blackjack Payout</Label>
                  <Select
                    value={gameRules.blackjackPayout}
                    onValueChange={(v) => setGameRules({ ...gameRules, blackjackPayout: v })}
                  >
                    <SelectTrigger id="payout">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3:2">3:2 (Standard)</SelectItem>
                      <SelectItem value="6:5">6:5 (Avoid)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between space-x-2 pt-6">
                  <Label htmlFor="s17" className="text-sm">
                    Dealer Stands on 17
                  </Label>
                  <Switch
                    id="s17"
                    checked={gameRules.dealerStandsOn17}
                    onCheckedChange={(checked) => setGameRules({ ...gameRules, dealerStandsOn17: checked })}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between space-x-2">
                  <Label htmlFor="das" className="text-sm">
                    Double After Split
                  </Label>
                  <Switch
                    id="das"
                    checked={gameRules.doubleAfterSplit}
                    onCheckedChange={(checked) => setGameRules({ ...gameRules, doubleAfterSplit: checked })}
                  />
                </div>

                <div className="flex items-center justify-between space-x-2">
                  <Label htmlFor="surrender" className="text-sm">
                    Surrender Allowed
                  </Label>
                  <Switch
                    id="surrender"
                    checked={gameRules.surrender}
                    onCheckedChange={(checked) => setGameRules({ ...gameRules, surrender: checked })}
                  />
                </div>
              </div>

              <Button onClick={handleStartSession} className="w-full">
                <Play className="mr-2 h-4 w-4" />
                Start Session
              </Button>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Casino:</span>
                  <span className="font-medium">{currentSession.casino}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Starting Bankroll:</span>
                  <span className="font-medium">{formatCurrency(currentSession.startingBankroll)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Hands Played:</span>
                  <span className="font-medium">{currentSession.handsPlayed}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ending">Ending Bankroll</Label>
                <Input
                  id="ending"
                  type="number"
                  value={endingBankroll}
                  onChange={(e) => setEndingBankroll(Number(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Session Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Add any notes about this session..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>

              <Button onClick={handleEndSession} className="w-full" variant="destructive">
                <Square className="mr-2 h-4 w-4" />
                End Session
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Session History */}
      <Card>
        <CardHeader>
          <CardTitle>Session History</CardTitle>
          <CardDescription>Review your past playing sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sessions.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No sessions recorded yet</p>
            ) : (
              sessions
                .slice()
                .reverse()
                .map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{session.casino}</h4>
                        {session.profit >= 0 ? (
                          <TrendingUp className="h-4 w-4 text-green-600" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {new Date(session.date).toLocaleDateString()} • {formatDuration(session.duration)} •{" "}
                        {session.handsPlayed} hands
                      </p>
                      {session.notes && <p className="text-sm text-muted-foreground italic">{session.notes}</p>}
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className={`text-lg font-bold ${session.profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {session.profit >= 0 ? "+" : ""}
                          {formatCurrency(session.profit)}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatCurrency(session.startingBankroll)} → {formatCurrency(session.endingBankroll)}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => deleteSession(session.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
