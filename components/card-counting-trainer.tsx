"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import PlayingCard from "./playing-card"
import { Play, Pause, RotateCcw } from "lucide-react"

export default function CardCountingTrainer() {
  const [runningCount, setRunningCount] = useState(0)
  const [trueCount, setTrueCount] = useState(0)
  const [decksRemaining, setDecksRemaining] = useState(6)
  const [currentCard, setCurrentCard] = useState({ value: "A", suit: "spades" })
  const [isRunning, setIsRunning] = useState(false)
  const [speed, setSpeed] = useState(1000)
  const [cardsDealt, setCardsDealt] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [userCount, setUserCount] = useState(0)

  const suits = ["hearts", "diamonds", "clubs", "spades"]
  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

  const getCardValue = (card: string) => {
    if (["2", "3", "4", "5", "6"].includes(card)) return 1
    if (["7", "8", "9"].includes(card)) return 0
    return -1
  }

  const dealCard = () => {
    const randomSuit = suits[Math.floor(Math.random() * suits.length)]
    const randomValue = values[Math.floor(Math.random() * values.length)]
    const newCard = { value: randomValue, suit: randomSuit }

    setCurrentCard(newCard)
    const cardValue = getCardValue(randomValue)
    setRunningCount((prev) => prev + cardValue)
    setCardsDealt((prev) => prev + 1)

    const newDecksRemaining = 6 - cardsDealt / 52
    setDecksRemaining(Math.max(0.5, newDecksRemaining))
    setTrueCount(Math.floor(runningCount / newDecksRemaining))
  }

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning) {
      interval = setInterval(dealCard, speed)
    }
    return () => clearInterval(interval)
  }, [isRunning, speed, runningCount, cardsDealt])

  const reset = () => {
    setRunningCount(0)
    setTrueCount(0)
    setDecksRemaining(6)
    setCardsDealt(0)
    setAccuracy(100)
    setUserCount(0)
    setIsRunning(false)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-2xl text-white">Hi-Lo Card Counting Trainer</CardTitle>
          <CardDescription className="text-gray-400">Master the Hi-Lo system with real-time practice</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Current Card Display */}
          <div className="flex justify-center">
            <PlayingCard value={currentCard.value} suit={currentCard.suit} size="xl" />
          </div>

          {/* Count Display */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="bg-gray-700/50 border-gray-600">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">Running Count</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-white">{runningCount}</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-700/50 border-gray-600">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">True Count</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-blue-400">{trueCount}</div>
              </CardContent>
            </Card>

            <Card className="bg-gray-700/50 border-gray-600">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm text-gray-400">Decks Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-400">{decksRemaining.toFixed(1)}</div>
              </CardContent>
            </Card>
          </div>

          {/* Statistics */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Cards Dealt</span>
                <span className="text-white font-semibold">{cardsDealt} / 312</span>
              </div>
              <Progress value={(cardsDealt / 312) * 100} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Accuracy</span>
                <span className="text-white font-semibold">{accuracy}%</span>
              </div>
              <Progress value={accuracy} className="h-2" />
            </div>
          </div>

          {/* Speed Control */}
          <div className="space-y-2">
            <label className="text-sm text-gray-400">Speed</label>
            <div className="flex gap-2">
              <Button
                variant={speed === 2000 ? "default" : "outline"}
                onClick={() => setSpeed(2000)}
                className="flex-1"
              >
                Slow
              </Button>
              <Button
                variant={speed === 1000 ? "default" : "outline"}
                onClick={() => setSpeed(1000)}
                className="flex-1"
              >
                Medium
              </Button>
              <Button variant={speed === 500 ? "default" : "outline"} onClick={() => setSpeed(500)} className="flex-1">
                Fast
              </Button>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <Button onClick={() => setIsRunning(!isRunning)} className="flex-1" size="lg">
              {isRunning ? (
                <>
                  <Pause className="mr-2 h-5 w-5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-2 h-5 w-5" />
                  Start
                </>
              )}
            </Button>
            <Button onClick={reset} variant="outline" size="lg">
              <RotateCcw className="mr-2 h-5 w-5" />
              Reset
            </Button>
          </div>

          {/* Hi-Lo Reference */}
          <Card className="bg-gray-700/30 border-gray-600">
            <CardHeader>
              <CardTitle className="text-sm text-white">Hi-Lo System Reference</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <Badge className="bg-green-500 mb-2">+1</Badge>
                  <div className="text-xs text-gray-400">2, 3, 4, 5, 6</div>
                </div>
                <div className="text-center">
                  <Badge className="bg-blue-500 mb-2">0</Badge>
                  <div className="text-xs text-gray-400">7, 8, 9</div>
                </div>
                <div className="text-center">
                  <Badge className="bg-red-500 mb-2">-1</Badge>
                  <div className="text-xs text-gray-400">10, J, Q, K, A</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  )
}
