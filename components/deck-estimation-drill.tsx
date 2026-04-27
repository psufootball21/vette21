"use client"

import { useState, useCallback, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Target, RotateCcw, CheckCircle, XCircle, AlertCircle, TrendingUp, Layers, Trophy } from "lucide-react"

interface DrillState {
  totalDecks: number
  cardsDealt: number
  runningCount: number
  userEstimate: string
  correctDecksRemaining: number
  trueCount: number
  isAnswered: boolean
  isCorrect: boolean | null
  totalQuestions: number
  correctAnswers: number
  difficulty: "beginner" | "intermediate" | "advanced"
}

const CARDS_PER_DECK = 52

export default function DeckEstimationDrill() {
  const [drillState, setDrillState] = useState<DrillState>({
    totalDecks: 6,
    cardsDealt: 0,
    runningCount: 0,
    userEstimate: "",
    correctDecksRemaining: 6,
    trueCount: 0,
    isAnswered: false,
    isCorrect: null,
    totalQuestions: 0,
    correctAnswers: 0,
    difficulty: "intermediate",
  })

  const generateNewScenario = useCallback(() => {
    const totalDecks = 6
    const totalCards = totalDecks * CARDS_PER_DECK

    let cardsDealt: number

    // Generate based on difficulty
    if (drillState.difficulty === "beginner") {
      const decksDealt = Math.floor(Math.random() * 5) + 1
      cardsDealt = decksDealt * CARDS_PER_DECK
    } else if (drillState.difficulty === "intermediate") {
      const halfDecksDealt = Math.floor(Math.random() * 10) + 1
      cardsDealt = halfDecksDealt * (CARDS_PER_DECK / 2)
    } else {
      cardsDealt = Math.floor(Math.random() * (totalCards - CARDS_PER_DECK)) + CARDS_PER_DECK
    }

    const runningCount = Math.floor(Math.random() * 41) - 20

    const cardsRemaining = totalCards - cardsDealt
    const decksRemaining = cardsRemaining / CARDS_PER_DECK
    const trueCount = Math.round(runningCount / decksRemaining)

    setDrillState((prev) => ({
      ...prev,
      totalDecks,
      cardsDealt,
      runningCount,
      correctDecksRemaining: decksRemaining,
      trueCount,
      userEstimate: "",
      isAnswered: false,
      isCorrect: null,
    }))
  }, [drillState.difficulty])

  useEffect(() => {
    generateNewScenario()
  }, [])

  const handleSubmit = () => {
    const userEstimateNum = Number.parseFloat(drillState.userEstimate)
    if (isNaN(userEstimateNum)) return

    const correctDecks = drillState.correctDecksRemaining

    let tolerance = 0.25

    if (correctDecks >= 5) {
      tolerance = 0.5
    } else if (correctDecks >= 1) {
      tolerance = 0.25
    } else {
      tolerance = 0.125
    }

    const isCorrect = Math.abs(userEstimateNum - correctDecks) <= tolerance

    setDrillState((prev) => ({
      ...prev,
      isAnswered: true,
      isCorrect,
      totalQuestions: prev.totalQuestions + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
    }))
  }

  const handleNext = () => {
    generateNewScenario()
  }

  const handleReset = () => {
    setDrillState((prev) => ({
      ...prev,
      totalQuestions: 0,
      correctAnswers: 0,
      userEstimate: "",
      isAnswered: false,
      isCorrect: null,
    }))
    generateNewScenario()
  }

  const handleDifficultyChange = (difficulty: "beginner" | "intermediate" | "advanced") => {
    setDrillState((prev) => ({
      ...prev,
      difficulty,
      totalQuestions: 0,
      correctAnswers: 0,
      userEstimate: "",
      isAnswered: false,
      isCorrect: null,
    }))
    setTimeout(() => generateNewScenario(), 0)
  }

  const cardsRemaining = drillState.totalDecks * CARDS_PER_DECK - drillState.cardsDealt
  const decksRemaining = cardsRemaining / CARDS_PER_DECK
  const decksDealt = drillState.cardsDealt / CARDS_PER_DECK

  const getRoundingExplanation = () => {
    const decks = drillState.correctDecksRemaining

    if (decks >= 5) {
      return {
        rule: "5+ Decks: Round to Whole Deck",
        explanation:
          "With 5 or more decks remaining, professional counters round to the nearest whole deck for simplicity and speed.",
        example: `Example: ${decks.toFixed(2)} decks ≈ ${Math.round(decks)} decks`,
        reasoning:
          "At high deck counts, precision is less critical. The true count changes slowly, so whole deck rounding is sufficiently accurate.",
      }
    } else if (decks >= 1) {
      return {
        rule: "1-5 Decks: Round to Half Deck (0.5)",
        explanation:
          "In this range, accuracy matters more. Round to the nearest half deck (0.5) for better true count precision.",
        example: `Example: ${decks.toFixed(2)} decks ≈ ${(Math.round(decks * 2) / 2).toFixed(1)} decks`,
        reasoning:
          "This is the most common situation in play. Half-deck precision gives accurate true counts without being too complicated.",
      }
    } else {
      return {
        rule: "< 1 Deck: Round to Quarter Deck (0.25)",
        explanation: "Near the end of the shoe, maximum precision is needed. Round to the nearest quarter deck (0.25).",
        example: `Example: ${decks.toFixed(2)} decks ≈ ${(Math.round(decks * 4) / 4).toFixed(2)} decks`,
        reasoning:
          "True count changes rapidly with few cards left. Quarter-deck precision ensures accurate betting and playing decisions.",
      }
    }
  }

  const getTrueCountExplanation = () => {
    const roundedDecks =
      drillState.correctDecksRemaining >= 5
        ? Math.round(drillState.correctDecksRemaining)
        : drillState.correctDecksRemaining >= 1
          ? Math.round(drillState.correctDecksRemaining * 2) / 2
          : Math.round(drillState.correctDecksRemaining * 4) / 4

    return {
      calculation: `True Count = Running Count ÷ Decks Remaining`,
      numbers: `TC = ${drillState.runningCount} ÷ ${roundedDecks.toFixed(2)} = ${drillState.trueCount}`,
      explanation:
        "The true count tells you the actual advantage per remaining deck. This determines your bet size and strategy deviations.",
      bettingImplication:
        drillState.trueCount >= 2
          ? `Positive TC +${drillState.trueCount}: Increase your bet! You have the advantage.`
          : drillState.trueCount <= -1
            ? `Negative TC ${drillState.trueCount}: Bet minimum or leave the table. House has increased advantage.`
            : "TC near 0: Bet minimum. No significant advantage either way.",
    }
  }

  // Render casino-style shoe with perspective
  const renderShoe = () => {
    const totalHeight = 400
    const cardThickness = 0.8
    const maxCards = drillState.totalDecks * CARDS_PER_DECK
    const cardsInShoe = cardsRemaining
    const heightPerCard = totalHeight / maxCards

    return (
      <div className="relative w-full h-[450px] flex items-end justify-center perspective-1000">
        {/* Shoe container - casino black/dark gray */}
        <div className="relative w-[280px] h-[420px] bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-lg shadow-2xl border-4 border-gray-700 overflow-hidden">
          {/* Shoe opening/slot at top */}
          <div className="absolute top-0 left-0 right-0 h-12 bg-gray-950 border-b-2 border-yellow-600" />

          {/* Cards in shoe - stacked horizontally with perspective */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col-reverse items-center gap-0">
            {Array.from({ length: Math.ceil(cardsInShoe / 4) }).map((_, i) => {
              const opacity = 1 - i * 0.02
              const width = 240 - i * 0.5
              return (
                <div
                  key={i}
                  className="bg-white rounded-sm shadow-md border border-gray-300 flex items-center justify-center"
                  style={{
                    height: `${cardThickness * 4}px`,
                    width: `${width}px`,
                    opacity: Math.max(0.3, opacity),
                    marginTop: "-0.5px",
                  }}
                >
                  {i === 0 && (
                    <div className="text-xs text-red-600 font-bold rotate-90">
                      {["♥", "♦", "♣", "♠"][Math.floor(Math.random() * 4)]}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Shoe label */}
          <div className="absolute bottom-2 left-0 right-0 text-center">
            <div className="text-yellow-500 font-bold text-sm">SHOE</div>
          </div>

          {/* Height indicator */}
          <div className="absolute left-2 top-16 bottom-16 w-1 bg-yellow-600/30 rounded">
            <div
              className="absolute bottom-0 w-full bg-yellow-600 rounded transition-all duration-500"
              style={{ height: `${(cardsInShoe / maxCards) * 100}%` }}
            />
          </div>
        </div>

        {/* Deck count indicator */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap">
          {decksRemaining.toFixed(2)} Decks Remaining
        </div>
      </div>
    )
  }

  // Render casino-style discard tray
  const renderDiscardTray = () => {
    const totalHeight = 400
    const maxCards = drillState.totalDecks * CARDS_PER_DECK
    const cardsInTray = drillState.cardsDealt

    return (
      <div className="relative w-full h-[450px] flex items-end justify-center perspective-1000">
        {/* Discard tray container - clear/translucent to see cards */}
        <div className="relative w-[280px] h-[420px] bg-gradient-to-br from-gray-200/20 via-gray-300/30 to-gray-400/20 rounded-lg shadow-2xl border-4 border-gray-600 overflow-hidden backdrop-blur-sm">
          {/* Tray opening at top */}
          <div className="absolute top-0 left-0 right-0 h-12 bg-gray-800/40 border-b-2 border-gray-500" />

          {/* Cards in discard tray - stacked with slight randomness */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col-reverse items-center gap-0">
            {Array.from({ length: Math.ceil(cardsInTray / 4) }).map((_, i) => {
              const offset = (Math.random() - 0.5) * 4
              const rotation = (Math.random() - 0.5) * 2
              const width = 240 - i * 0.3
              return (
                <div
                  key={i}
                  className="bg-white rounded-sm shadow-md border border-gray-300 flex items-center justify-center"
                  style={{
                    height: `${0.8 * 4}px`,
                    width: `${width}px`,
                    marginTop: "-0.5px",
                    transform: `translateX(${offset}px) rotate(${rotation}deg)`,
                  }}
                >
                  {i === 0 && (
                    <div className="text-xs text-black font-bold rotate-90">
                      {["♥", "♦", "♣", "♠"][Math.floor(Math.random() * 4)]}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Tray label */}
          <div className="absolute bottom-2 left-0 right-0 text-center">
            <div className="text-gray-700 font-bold text-sm">DISCARD</div>
          </div>

          {/* Height indicator */}
          <div className="absolute right-2 top-16 bottom-16 w-1 bg-red-600/30 rounded">
            <div
              className="absolute bottom-0 w-full bg-red-600 rounded transition-all duration-500"
              style={{ height: `${(cardsInTray / maxCards) * 100}%` }}
            />
          </div>
        </div>

        {/* Deck count indicator */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap">
          {decksDealt.toFixed(2)} Decks Dealt
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-100 border-2 border-blue-600">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center flex items-center justify-center gap-3">
              <Layers className="h-8 w-8 text-blue-600" />
              Deck Estimation Drill
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Master true count conversion with realistic casino visuals
            </p>
          </CardHeader>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-green-50 border-2 border-green-600">
            <CardContent className="p-4 text-center">
              <Trophy className="h-6 w-6 text-green-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-green-600">
                {drillState.totalQuestions > 0
                  ? `${Math.round((drillState.correctAnswers / drillState.totalQuestions) * 100)}%`
                  : "0%"}
              </div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-2 border-blue-600">
            <CardContent className="p-4 text-center">
              <CheckCircle className="h-6 w-6 text-blue-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-blue-600">{drillState.correctAnswers}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-2 border-orange-600">
            <CardContent className="p-4 text-center">
              <Target className="h-6 w-6 text-orange-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-orange-600">{drillState.totalQuestions}</div>
              <div className="text-sm text-muted-foreground">Total</div>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-2 border-purple-600">
            <CardContent className="p-4 text-center">
              <TrendingUp className="h-6 w-6 text-purple-600 mx-auto mb-2" />
              <div className="text-3xl font-bold text-purple-600">
                {drillState.runningCount > 0 ? "+" : ""}
                {drillState.runningCount}
              </div>
              <div className="text-sm text-muted-foreground">Running Count</div>
            </CardContent>
          </Card>
        </div>

        {/* Difficulty Selection */}
        <Card>
          <CardContent className="p-6">
            <Label className="text-lg font-semibold mb-3 block">Difficulty Level</Label>
            <RadioGroup
              value={drillState.difficulty}
              onValueChange={(value) => handleDifficultyChange(value as "beginner" | "intermediate" | "advanced")}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="flex items-center space-x-2 border-2 border-green-500 rounded-lg p-4 cursor-pointer hover:bg-green-50">
                <RadioGroupItem value="beginner" id="beginner" />
                <Label htmlFor="beginner" className="cursor-pointer flex-1">
                  <div className="font-semibold">Beginner</div>
                  <div className="text-sm text-muted-foreground">Even deck amounts only</div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border-2 border-blue-500 rounded-lg p-4 cursor-pointer hover:bg-blue-50">
                <RadioGroupItem value="intermediate" id="intermediate" />
                <Label htmlFor="intermediate" className="cursor-pointer flex-1">
                  <div className="font-semibold">Intermediate</div>
                  <div className="text-sm text-muted-foreground">Half-deck increments</div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border-2 border-red-500 rounded-lg p-4 cursor-pointer hover:bg-red-50">
                <RadioGroupItem value="advanced" id="advanced" />
                <Label htmlFor="advanced" className="cursor-pointer flex-1">
                  <div className="font-semibold">Advanced</div>
                  <div className="text-sm text-muted-foreground">Random amounts (casino-realistic)</div>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Casino-Style Shoe and Discard Tray */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-green-900 to-green-950 border-4 border-yellow-600">
            <CardContent className="p-6">{renderShoe()}</CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-900 to-green-950 border-4 border-red-600">
            <CardContent className="p-6">{renderDiscardTray()}</CardContent>
          </Card>
        </div>

        {/* Question */}
        <Card className="bg-white border-2 border-gray-300">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold">
                  Running Count: {drillState.runningCount > 0 ? "+" : ""}
                  {drillState.runningCount}
                </h3>
                <p className="text-lg text-muted-foreground">How many decks remain in the shoe?</p>
              </div>

              {!drillState.isAnswered ? (
                <div className="max-w-md mx-auto space-y-4">
                  <div>
                    <Label htmlFor="estimate" className="text-lg font-semibold">
                      Your Estimate (in decks)
                    </Label>
                    <Input
                      id="estimate"
                      type="number"
                      step="0.25"
                      value={drillState.userEstimate}
                      onChange={(e) => setDrillState((prev) => ({ ...prev, userEstimate: e.target.value }))}
                      placeholder="e.g., 2.5"
                      className="text-xl text-center mt-2"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSubmit()
                      }}
                    />
                  </div>
                  <Button
                    onClick={handleSubmit}
                    size="lg"
                    className="w-full text-xl py-6"
                    disabled={!drillState.userEstimate}
                  >
                    Submit Answer
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="text-center space-y-4">
                    {drillState.isCorrect ? (
                      <>
                        <CheckCircle className="h-20 w-20 text-green-500 mx-auto" />
                        <h3 className="text-3xl font-bold text-green-600">Correct!</h3>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-20 w-20 text-red-500 mx-auto" />
                        <h3 className="text-3xl font-bold text-red-600">Not Quite</h3>
                      </>
                    )}
                    <div className="space-y-2">
                      <p className="text-xl">
                        Your estimate: <span className="font-bold">{drillState.userEstimate} decks</span>
                      </p>
                      <p className="text-xl">
                        Correct answer:{" "}
                        <span className="font-bold text-green-600">
                          {drillState.correctDecksRemaining.toFixed(2)} decks
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertCircle className="h-5 w-5 text-blue-600" />
                        <h4 className="font-semibold text-blue-900">{getRoundingExplanation().rule}</h4>
                      </div>
                      <p className="text-blue-800 mb-2">{getRoundingExplanation().explanation}</p>
                      <p className="text-blue-700 text-sm font-mono bg-blue-100 p-2 rounded">
                        {getRoundingExplanation().example}
                      </p>
                      <p className="text-blue-800 text-sm mt-2">{getRoundingExplanation().reasoning}</p>
                    </div>

                    <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-5 w-5 text-purple-600" />
                        <h4 className="font-semibold text-purple-900">True Count Conversion</h4>
                      </div>
                      <p className="text-purple-800 mb-2">{getTrueCountExplanation().calculation}</p>
                      <p className="text-purple-700 text-sm font-mono bg-purple-100 p-2 rounded mb-2">
                        {getTrueCountExplanation().numbers}
                      </p>
                      <p className="text-purple-800 text-sm mb-2">{getTrueCountExplanation().explanation}</p>
                      <div
                        className={`text-sm font-semibold p-2 rounded ${
                          drillState.trueCount >= 2
                            ? "bg-green-100 text-green-800"
                            : drillState.trueCount <= -1
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {getTrueCountExplanation().bettingImplication}
                      </div>
                    </div>

                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
                      <div className="flex items-center gap-2 mb-2">
                        <Trophy className="h-5 w-5 text-yellow-600" />
                        <h4 className="font-semibold text-yellow-900">Professional Standards</h4>
                      </div>
                      <ul className="text-yellow-800 text-sm space-y-1">
                        <li>• Most professional teams use half-deck estimation as standard</li>
                        <li>• Speed matters: Estimate within 1-2 seconds during play</li>
                        <li>• Practice visual estimation by comparing discard tray height to shoe</li>
                        <li>• In casinos, glancing at discards should feel natural and undetectable</li>
                        <li>• Memorize "checkpoints" - what various deck amounts look like in the tray</li>
                      </ul>
                    </div>
                  </div>

                  <Button onClick={handleNext} size="lg" className="w-full text-xl py-6">
                    Next Question
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Button onClick={handleReset} variant="outline" size="lg">
            <RotateCcw className="mr-2 h-5 w-5" />
            Reset Progress
          </Button>
        </div>
      </div>
    </div>
  )
}
