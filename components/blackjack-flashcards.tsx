"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useFlashcardStorage } from "@/hooks/use-flashcard-storage"
import { basicStrategyScenarios, illustrious18Scenarios, fab4Scenarios } from "@/data/flashcard-scenarios"
import type { FlashcardScenario } from "@/types/flashcard"
import { RotateCw, Award, Target, BarChart3, Settings2 } from "lucide-react"

export default function BlackjackFlashcards() {
  const { progress, isLoading, updateStats, updateSettings, resetProgress } = useFlashcardStorage()
  const [currentCard, setCurrentCard] = useState<FlashcardScenario | null>(null)
  const [isFlipped, setIsFlipped] = useState(false)
  const [selectedAction, setSelectedAction] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 })

  // Get filtered scenarios based on settings
  const availableScenarios = useMemo(() => {
    if (!progress?.settings) return []

    const scenarios: FlashcardScenario[] = []

    if (progress.settings.includeBasicStrategy) {
      scenarios.push(...basicStrategyScenarios)
    }
    if (progress.settings.includeIllustrious18) {
      scenarios.push(...illustrious18Scenarios)
    }
    if (progress.settings.includeFab4 && progress.settings.surrenderAllowed) {
      scenarios.push(...fab4Scenarios)
    }

    return scenarios
  }, [progress?.settings])

  // Adaptive learning: prioritize cards that need review
  const getNextCard = () => {
    if (availableScenarios.length === 0) return null

    // Get cards that need to be repeated (missed < 3 times)
    const cardsToRepeat = availableScenarios.filter((scenario) => {
      const stats = progress.stats[scenario.id]
      return stats && stats.repeatCount > 0 && stats.repeatCount < 3
    })

    // 70% chance to review a missed card, 30% chance for new/mastered card
    if (cardsToRepeat.length > 0 && Math.random() < 0.7) {
      return cardsToRepeat[Math.floor(Math.random() * cardsToRepeat.length)]
    }

    // Otherwise, pick any card (prefer less practiced ones)
    const sortedByAttempts = [...availableScenarios].sort((a, b) => {
      const attemptsA = progress.stats[a.id]?.attempts || 0
      const attemptsB = progress.stats[b.id]?.attempts || 0
      return attemptsA - attemptsB
    })

    return sortedByAttempts[0]
  }

  // Initialize first card
  useEffect(() => {
    if (!isLoading && !currentCard && availableScenarios.length > 0) {
      setCurrentCard(getNextCard())
    }
  }, [isLoading, availableScenarios.length])

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const handleActionSelect = (action: string) => {
    if (!currentCard || selectedAction) return

    setSelectedAction(action)
    const isCorrect = action === currentCard.correctAction

    if (isCorrect) {
      setFeedback("✅ Correct!")
      updateStats(currentCard.id, true)
      setSessionStats((prev) => ({ correct: prev.correct + 1, total: prev.total + 1 }))
    } else {
      setFeedback(`❌ Wrong - should ${currentCard.correctAction}`)
      updateStats(currentCard.id, false)
      setSessionStats((prev) => ({ ...prev, total: prev.total + 1 }))
    }

    setIsFlipped(true)
  }

  const handleNextCard = () => {
    setCurrentCard(getNextCard())
    setIsFlipped(false)
    setSelectedAction(null)
    setFeedback(null)
  }

  // Calculate overall stats
  const overallStats = useMemo(() => {
    if (!progress?.stats) {
      return { statsArray: [], totalAttempts: 0, totalCorrect: 0, overallAccuracy: 0 }
    }

    const statsArray = Object.entries(progress.stats).map(([id, stats]) => ({
      id,
      ...stats,
      accuracy: stats.attempts > 0 ? (stats.correct / stats.attempts) * 100 : 0,
    }))

    const totalAttempts = statsArray.reduce((sum, s) => sum + s.attempts, 0)
    const totalCorrect = statsArray.reduce((sum, s) => sum + s.correct, 0)
    const overallAccuracy = totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0

    return { statsArray, totalAttempts, totalCorrect, overallAccuracy }
  }, [progress?.stats])

  // Get scenario details for stats table
  const getScenarioById = (id: string) => {
    return availableScenarios.find((s) => s.id === id)
  }

  const actions = ["Hit", "Stand", "Double", "Split", "Surrender", "Insurance"]

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-white">
          <RotateCw className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p>Loading flashcards...</p>
        </div>
      </div>
    )
  }

  if (!progress?.settings) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-white">
          <p>Error loading flashcard settings. Please refresh the page.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2 text-white">
          <Award className="w-8 h-8" />
          Blackjack Flashcard Drills
        </h1>
        <p className="text-slate-300">
          Master basic strategy, Illustrious 18 deviations, and Fab 4 surrenders with adaptive learning
        </p>
      </div>

      <Tabs defaultValue="practice" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-slate-800">
          <TabsTrigger value="practice" className="data-[state=active]:bg-slate-700">
            <Target className="w-4 h-4 mr-2" />
            Practice
          </TabsTrigger>
          <TabsTrigger value="stats" className="data-[state=active]:bg-slate-700">
            <BarChart3 className="w-4 h-4 mr-2" />
            Statistics
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-slate-700">
            <Settings2 className="w-4 h-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>

        <TabsContent value="practice" className="space-y-4">
          {/* Session Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">Session Accuracy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  {sessionStats.total > 0 ? `${((sessionStats.correct / sessionStats.total) * 100).toFixed(1)}%` : "0%"}
                </div>
                <p className="text-xs text-slate-400">
                  {sessionStats.correct} / {sessionStats.total} correct
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">Overall Accuracy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">{overallStats.overallAccuracy.toFixed(1)}%</div>
                <p className="text-xs text-slate-400">
                  {overallStats.totalCorrect} / {overallStats.totalAttempts} all-time
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-slate-200">Cards to Review</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">
                  {Object.values(progress.stats).filter((s) => s.repeatCount > 0 && s.repeatCount < 3).length}
                </div>
                <p className="text-xs text-slate-400">Need more practice</p>
              </CardContent>
            </Card>
          </div>

          {/* Flashcard */}
          {currentCard ? (
            <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-sm border-slate-600 text-slate-200">
                    {currentCard.category === "basic-strategy" && "📚 Basic Strategy"}
                    {currentCard.category === "illustrious-18" && "⭐ Illustrious 18"}
                    {currentCard.category === "fab-4" && "🎯 Fab 4"}
                  </Badge>
                  {currentCard.trueCount !== undefined && (
                    <Badge variant="secondary" className="text-sm bg-slate-700">
                      TC: {currentCard.trueCount > 0 ? "+" : ""}
                      {currentCard.trueCount}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Card Display */}
                <div
                  className={`relative min-h-[200px] rounded-lg border-2 border-slate-600 bg-slate-800/50 p-8 cursor-pointer transition-all duration-300 ${
                    isFlipped ? "bg-green-900/20" : ""
                  }`}
                  onClick={handleFlip}
                >
                  {!isFlipped ? (
                    <div className="text-center space-y-4">
                      <div className="text-sm text-slate-400 mb-2">PLAYER HAND vs DEALER</div>
                      <div className="text-4xl font-bold mb-4 text-white">{currentCard.playerHand}</div>
                      <div className="text-2xl text-slate-300">vs</div>
                      <div className="text-4xl font-bold mt-4 text-white">{currentCard.dealerCard}</div>
                      {currentCard.trueCount !== undefined && (
                        <div className="text-lg text-blue-400 mt-4">
                          True Count: {currentCard.trueCount > 0 ? "+" : ""}
                          {currentCard.trueCount}
                        </div>
                      )}
                      <div className="text-xs text-slate-500 mt-6">Click to flip or select an action below</div>
                    </div>
                  ) : (
                    <div className="text-center space-y-4">
                      <div className="text-sm text-slate-400 mb-2">CORRECT ACTION</div>
                      <div className="text-5xl font-bold text-green-400 mb-4">{currentCard.correctAction}</div>
                      <div className="text-sm text-slate-300 border-t border-slate-600 pt-4 mt-4">
                        {currentCard.explanation}
                      </div>
                      {feedback && (
                        <div
                          className={`text-lg font-bold mt-4 ${
                            feedback.includes("Correct") ? "text-green-400" : "text-red-400"
                          }`}
                        >
                          {feedback}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {actions.map((action) => (
                    <Button
                      key={action}
                      onClick={() => handleActionSelect(action)}
                      disabled={selectedAction !== null}
                      variant={
                        selectedAction === action
                          ? action === currentCard.correctAction
                            ? "default"
                            : "destructive"
                          : "outline"
                      }
                      className="h-16 text-lg"
                    >
                      {action}
                    </Button>
                  ))}
                </div>

                {/* Next Button */}
                {selectedAction && (
                  <Button onClick={handleNextCard} className="w-full h-12 text-lg" size="lg">
                    Next Card →
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="py-12 text-center">
                <p className="text-slate-400">No flashcards available. Please adjust your settings.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Performance Statistics</CardTitle>
              <CardDescription className="text-slate-400">Track your progress across all scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-300">Scenario</TableHead>
                      <TableHead className="text-slate-300">Category</TableHead>
                      <TableHead className="text-right text-slate-300">Attempts</TableHead>
                      <TableHead className="text-right text-slate-300">Correct</TableHead>
                      <TableHead className="text-right text-slate-300">Accuracy</TableHead>
                      <TableHead className="text-right text-slate-300">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overallStats.statsArray
                      .sort((a, b) => a.accuracy - b.accuracy)
                      .map((stat) => {
                        const scenario = getScenarioById(stat.id)
                        if (!scenario) return null

                        return (
                          <TableRow key={stat.id} className="border-slate-700">
                            <TableCell className="font-medium text-slate-200">
                              <div className="text-sm">
                                {scenario.playerHand} vs {scenario.dealerCard}
                              </div>
                              {scenario.trueCount !== undefined && (
                                <div className="text-xs text-slate-400">
                                  TC: {scenario.trueCount > 0 ? "+" : ""}
                                  {scenario.trueCount}
                                </div>
                              )}
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline" className="text-xs border-slate-600">
                                {scenario.category === "basic-strategy" && "Basic"}
                                {scenario.category === "illustrious-18" && "I18"}
                                {scenario.category === "fab-4" && "Fab4"}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-right text-slate-200">{stat.attempts}</TableCell>
                            <TableCell className="text-right text-slate-200">{stat.correct}</TableCell>
                            <TableCell className="text-right">
                              <span
                                className={
                                  stat.accuracy >= 90
                                    ? "text-green-400 font-bold"
                                    : stat.accuracy >= 70
                                      ? "text-yellow-400"
                                      : "text-red-400"
                                }
                              >
                                {stat.accuracy.toFixed(1)}%
                              </span>
                            </TableCell>
                            <TableCell className="text-right">
                              {stat.repeatCount > 0 ? (
                                <Badge variant="destructive">Review ({stat.repeatCount}/3)</Badge>
                              ) : stat.accuracy >= 90 ? (
                                <Badge variant="default" className="bg-green-600">
                                  Mastered
                                </Badge>
                              ) : (
                                <Badge variant="secondary">Learning</Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        )
                      })}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Overall Progress */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Overall Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-slate-300">Total Accuracy</span>
                  <span className="text-sm font-bold text-white">{overallStats.overallAccuracy.toFixed(1)}%</span>
                </div>
                <Progress value={overallStats.overallAccuracy} className="h-2" />
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white">{overallStats.totalAttempts}</div>
                  <div className="text-xs text-slate-400">Total Attempts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{overallStats.totalCorrect}</div>
                  <div className="text-xs text-slate-400">Correct</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-400">
                    {overallStats.totalAttempts - overallStats.totalCorrect}
                  </div>
                  <div className="text-xs text-slate-400">Incorrect</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Flashcard Settings</CardTitle>
              <CardDescription className="text-slate-400">Customize which scenarios to practice</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-slate-200">Basic Strategy</Label>
                    <p className="text-sm text-slate-400">21 key decisions for 6-deck, S17, DAS</p>
                  </div>
                  <Switch
                    checked={progress.settings.includeBasicStrategy}
                    onCheckedChange={(checked) => updateSettings({ includeBasicStrategy: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-slate-200">Illustrious 18</Label>
                    <p className="text-sm text-slate-400">Top 18 count-dependent deviations</p>
                  </div>
                  <Switch
                    checked={progress.settings.includeIllustrious18}
                    onCheckedChange={(checked) => updateSettings({ includeIllustrious18: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-slate-200">Fab 4 Surrenders</Label>
                    <p className="text-sm text-slate-400">4 most important surrender decisions</p>
                  </div>
                  <Switch
                    checked={progress.settings.includeFab4}
                    onCheckedChange={(checked) => updateSettings({ includeFab4: checked })}
                    disabled={!progress.settings.surrenderAllowed}
                  />
                </div>
              </div>

              <div className="border-t border-slate-700 pt-6 space-y-4">
                <h3 className="font-semibold text-white">Game Rules</h3>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-slate-200">Dealer Hits Soft 17 (H17)</Label>
                    <p className="text-sm text-slate-400">Changes some basic strategy decisions</p>
                  </div>
                  <Switch
                    checked={progress.settings.dealerHitsSoft17}
                    onCheckedChange={(checked) => updateSettings({ dealerHitsSoft17: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-slate-200">Surrender Allowed</Label>
                    <p className="text-sm text-slate-400">Enable surrender options and Fab 4</p>
                  </div>
                  <Switch
                    checked={progress.settings.surrenderAllowed}
                    onCheckedChange={(checked) => updateSettings({ surrenderAllowed: checked })}
                  />
                </div>
              </div>

              <div className="border-t border-slate-700 pt-6">
                <Button
                  variant="destructive"
                  onClick={() => {
                    if (confirm("Are you sure you want to reset all progress?")) {
                      resetProgress()
                      setSessionStats({ correct: 0, total: 0 })
                    }
                  }}
                  className="w-full"
                >
                  Reset All Progress
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">About the System</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-slate-400">
              <p>
                <strong className="text-slate-200">Adaptive Learning:</strong> Cards you miss will be repeated up to 3
                times with 70% priority.
              </p>
              <p>
                <strong className="text-slate-200">Mastery Tracking:</strong> Each scenario tracks attempts, accuracy,
                and review status.
              </p>
              <p>
                <strong className="text-slate-200">Industry Standards:</strong> All decisions follow Wizard of Odds
                basic strategy and standard Hi-Lo deviations.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
