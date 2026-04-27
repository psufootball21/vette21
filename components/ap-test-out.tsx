"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import { Card as UIComponent, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { AlertCircle, CheckCircle, Clock, Target, TrendingUp, AlertTriangle, Play } from "lucide-react"
import PlayingCard from "./playing-card"

interface Card {
  value: string
  suit: "hearts" | "diamonds" | "spades" | "clubs"
  countValue: number
}

interface TestQuestion {
  id: number
  type: "running_count" | "true_count" | "betting" | "playing_deviation"
  question: string
  correctAnswer: number | string
  userAnswer?: number | string
  timeAsked: number
  timeAnswered?: number
  currentRC: number
  currentTC: number
  decksRemaining: number
}

interface Hand {
  cards: Card[]
  bet: number
  isDealer: boolean
}

export default function APTestOut() {
  const [testMode, setTestMode] = useState<"practice" | "test" | null>(null)
  const [testActive, setTestActive] = useState(false)
  const [dealingActive, setDealingActive] = useState(false)
  const [questions, setQuestions] = useState<TestQuestion[]>([])
  const [runningCount, setRunningCount] = useState(0)
  const [trueCount, setTrueCount] = useState(0)
  const [decksRemaining, setDecksRemaining] = useState(6)
  const [cardsDealt, setCardsDealt] = useState<Card[]>([])
  const [currentHands, setCurrentHands] = useState<Hand[]>([])
  const [testProgress, setTestProgress] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState<TestQuestion | null>(null)
  const [userAnswer, setUserAnswer] = useState("")
  const [showingFeedback, setShowingFeedback] = useState(false)
  const [feedbackCorrect, setFeedbackCorrect] = useState(false)
  const [questionStartTime, setQuestionStartTime] = useState(0)
  const [testResults, setTestResults] = useState<{
    score: number
    passed: boolean
    questions: TestQuestion[]
    avgTimePerQuestion: number
    accuracyByType: { [key: string]: number }
  } | null>(null)
  const [penetration, setPenetration] = useState(0)
  const [handNumber, setHandNumber] = useState(0)
  const dealIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const questionIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const cardValues = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
  const suits: ("hearts" | "diamonds" | "spades" | "clubs")[] = ["hearts", "diamonds", "spades", "clubs"]

  const getCountValue = (value: string): number => {
    if (["2", "3", "4", "5", "6"].includes(value)) return 1
    if (["7", "8", "9"].includes(value)) return 0
    return -1 // 10, J, Q, K, A
  }

  const dealCard = useCallback((): Card => {
    const value = cardValues[Math.floor(Math.random() * cardValues.length)]
    const suit = suits[Math.floor(Math.random() * suits.length)]
    return {
      value,
      suit,
      countValue: getCountValue(value),
    }
  }, [])

  const calculateHandValue = (cards: Card[]): number => {
    let sum = 0
    let aces = 0

    for (const card of cards) {
      if (card.value === "A") {
        sum += 11
        aces++
      } else if (["J", "Q", "K"].includes(card.value)) {
        sum += 10
      } else {
        sum += Number.parseInt(card.value)
      }
    }

    while (sum > 21 && aces > 0) {
      sum -= 10
      aces--
    }

    return sum
  }

  const startTest = (mode: "practice" | "test") => {
    setTestMode(mode)
    setTestActive(true)
    setDealingActive(true)
    setQuestions([])
    setRunningCount(0)
    setTrueCount(0)
    setDecksRemaining(6)
    setCardsDealt([])
    setCurrentHands([])
    setTestProgress(0)
    setTestResults(null)
    setPenetration(0)
    setHandNumber(0)
    setCurrentQuestion(null)

    // Start dealing hands automatically
    startDealingHands()
  }

  const startDealingHands = () => {
    if (dealIntervalRef.current) {
      clearInterval(dealIntervalRef.current)
    }

    dealIntervalRef.current = setInterval(() => {
      dealNewHand()
    }, 3000) // Deal a new hand every 3 seconds
  }

  const dealNewHand = () => {
    // Deal cards to 3 players and dealer
    const newHands: Hand[] = []
    const allNewCards: Card[] = []

    // Player hands
    for (let i = 0; i < 3; i++) {
      const card1 = dealCard()
      const card2 = dealCard()
      allNewCards.push(card1, card2)
      newHands.push({
        cards: [card1, card2],
        bet: 25,
        isDealer: false,
      })
    }

    // Dealer hand (one card up, one down - we only count the up card)
    const dealerUpCard = dealCard()
    allNewCards.push(dealerUpCard)
    newHands.push({
      cards: [dealerUpCard],
      bet: 0,
      isDealer: true,
    })

    // Update all cards dealt
    const updatedCards = [...cardsDealt, ...allNewCards]
    setCardsDealt(updatedCards)
    setCurrentHands(newHands)
    setHandNumber((prev) => prev + 1)

    // Update running count
    const newRC = updatedCards.reduce((sum, card) => sum + card.countValue, 0)
    setRunningCount(newRC)

    // Update decks remaining and true count
    const cardsUsed = updatedCards.length
    const newDecksRemaining = Math.max(0.5, 6 - cardsUsed / 52)
    setDecksRemaining(newDecksRemaining)

    const newTC = Math.round(newRC / newDecksRemaining)
    setTrueCount(newTC)

    // Update penetration
    const newPenetration = (cardsUsed / (6 * 52)) * 100
    setPenetration(newPenetration)

    // Maybe ask a question (random chance)
    if (Math.random() < 0.25 && !currentQuestion && questions.length < (testMode === "practice" ? 30 : 50)) {
      askQuestion(newRC, newTC, newDecksRemaining)
    }

    // Check if test should end
    if (questions.length >= (testMode === "practice" ? 30 : 50) && !currentQuestion) {
      endTest()
    }

    // Reshuffle at 75% penetration
    if (newPenetration > 75) {
      setCardsDealt([])
      setRunningCount(0)
      setTrueCount(0)
      setDecksRemaining(6)
      setPenetration(0)
    }
  }

  const askQuestion = (currentRC: number, currentTC: number, decksRem: number) => {
    const questionTypes: TestQuestion["type"][] = ["running_count", "true_count", "betting", "playing_deviation"]
    const randomType = questionTypes[Math.floor(Math.random() * questionTypes.length)]

    let question: TestQuestion

    if (randomType === "running_count") {
      question = {
        id: questions.length + 1,
        type: "running_count",
        question: "What is the running count?",
        correctAnswer: currentRC,
        timeAsked: Date.now(),
        currentRC,
        currentTC,
        decksRemaining: decksRem,
      }
    } else if (randomType === "true_count") {
      question = {
        id: questions.length + 1,
        type: "true_count",
        question: `What is the true count? (${decksRem.toFixed(1)} decks remaining)`,
        correctAnswer: currentTC,
        timeAsked: Date.now(),
        currentRC,
        currentTC,
        decksRemaining: decksRem,
      }
    } else if (randomType === "betting") {
      const minBet = 25
      const optimalBet = currentTC <= 1 ? minBet : minBet * Math.max(1, currentTC - 1)
      question = {
        id: questions.length + 1,
        type: "betting",
        question: `What should you bet? (Min: $${minBet}, TC: ${currentTC > 0 ? "+" : ""}${currentTC})`,
        correctAnswer: optimalBet,
        timeAsked: Date.now(),
        currentRC,
        currentTC,
        decksRemaining: decksRem,
      }
    } else {
      // Playing deviation
      if (currentHands.length > 0) {
        const playerHand = currentHands[0]
        const dealerCard = currentHands[currentHands.length - 1].cards[0]
        const playerValue = calculateHandValue(playerHand.cards)

        question = {
          id: questions.length + 1,
          type: "playing_deviation",
          question: `You have ${playerValue} vs Dealer ${dealerCard.value} (TC: ${currentTC > 0 ? "+" : ""}${currentTC}). What do you do?`,
          correctAnswer: "Stand", // Simplified for demo
          timeAsked: Date.now(),
          currentRC,
          currentTC,
          decksRemaining: decksRem,
        }
      } else {
        // Fall back to RC question
        question = {
          id: questions.length + 1,
          type: "running_count",
          question: "What is the running count?",
          correctAnswer: currentRC,
          timeAsked: Date.now(),
          currentRC,
          currentTC,
          decksRemaining: decksRem,
        }
      }
    }

    setCurrentQuestion(question)
    setQuestionStartTime(Date.now())
    setDealingActive(false) // Pause dealing while question is active

    if (dealIntervalRef.current) {
      clearInterval(dealIntervalRef.current)
    }
  }

  const submitAnswer = () => {
    if (!currentQuestion || !userAnswer) return

    const timeAnswered = Date.now()

    let isCorrect = false
    let answer: number | string

    if (currentQuestion.type === "playing_deviation") {
      answer = userAnswer.toLowerCase()
      isCorrect = answer === (currentQuestion.correctAnswer as string).toLowerCase()
    } else {
      answer = Number.parseFloat(userAnswer)
      const correctNum = currentQuestion.correctAnswer as number
      // Allow ±1 tolerance for count questions, exact for betting
      const tolerance = currentQuestion.type === "betting" ? 0 : 1
      isCorrect = Math.abs(answer - correctNum) <= tolerance
    }

    const updatedQuestion = {
      ...currentQuestion,
      userAnswer: answer,
      timeAnswered,
    }

    const updatedQuestions = [...questions, updatedQuestion]
    setQuestions(updatedQuestions)

    // Show feedback in practice mode
    if (testMode === "practice") {
      setFeedbackCorrect(isCorrect)
      setShowingFeedback(true)
      setTimeout(() => {
        setShowingFeedback(false)
        continueAfterQuestion(updatedQuestions)
      }, 1500)
    } else {
      continueAfterQuestion(updatedQuestions)
    }

    setUserAnswer("")
  }

  const continueAfterQuestion = (updatedQuestions: TestQuestion[]) => {
    setCurrentQuestion(null)

    // Update progress
    const totalQuestions = testMode === "practice" ? 30 : 50
    const newProgress = (updatedQuestions.length / totalQuestions) * 100
    setTestProgress(newProgress)

    // Check if test is complete
    if (updatedQuestions.length >= totalQuestions) {
      endTest()
      return
    }

    // Resume dealing
    setDealingActive(true)
    startDealingHands()
  }

  const endTest = () => {
    setTestActive(false)
    setDealingActive(false)
    if (dealIntervalRef.current) {
      clearInterval(dealIntervalRef.current)
    }
    if (questionIntervalRef.current) {
      clearInterval(questionIntervalRef.current)
    }

    calculateResults()
  }

  const calculateResults = () => {
    const correctAnswers = questions.filter((q) => {
      if (q.type === "playing_deviation") {
        return (q.userAnswer as string)?.toLowerCase() === (q.correctAnswer as string).toLowerCase()
      }
      const tolerance = q.type === "betting" ? 0 : 1
      return Math.abs((q.userAnswer as number) - (q.correctAnswer as number)) <= tolerance
    }).length

    const score = questions.length > 0 ? (correctAnswers / questions.length) * 100 : 0
    const passed = score >= 98

    // Calculate accuracy by type
    const accuracyByType: { [key: string]: number } = {}
    const types = ["running_count", "true_count", "betting", "playing_deviation"]

    for (const type of types) {
      const typeQuestions = questions.filter((q) => q.type === type)
      if (typeQuestions.length > 0) {
        const correct = typeQuestions.filter((q) => {
          if (type === "playing_deviation") {
            return (q.userAnswer as string)?.toLowerCase() === (q.correctAnswer as string).toLowerCase()
          }
          const tolerance = type === "betting" ? 0 : 1
          return Math.abs((q.userAnswer as number) - (q.correctAnswer as number)) <= tolerance
        }).length
        accuracyByType[type] = (correct / typeQuestions.length) * 100
      }
    }

    const totalTime = questions.reduce((sum, q) => sum + ((q.timeAnswered || 0) - q.timeAsked), 0)
    const avgTimePerQuestion = questions.length > 0 ? totalTime / questions.length / 1000 : 0

    setTestResults({
      score,
      passed,
      questions,
      avgTimePerQuestion,
      accuracyByType,
    })
  }

  const resetTest = () => {
    setTestMode(null)
    setTestActive(false)
    setDealingActive(false)
    setCurrentQuestion(null)
    setQuestions([])
    setRunningCount(0)
    setTrueCount(0)
    setDecksRemaining(6)
    setCardsDealt([])
    setCurrentHands([])
    setTestProgress(0)
    setUserAnswer("")
    setTestResults(null)
    setPenetration(0)
    setHandNumber(0)

    if (dealIntervalRef.current) {
      clearInterval(dealIntervalRef.current)
    }
    if (questionIntervalRef.current) {
      clearInterval(questionIntervalRef.current)
    }
  }

  useEffect(() => {
    return () => {
      if (dealIntervalRef.current) {
        clearInterval(dealIntervalRef.current)
      }
      if (questionIntervalRef.current) {
        clearInterval(questionIntervalRef.current)
      }
    }
  }, [])

  return (
    <div className="space-y-4 max-w-7xl mx-auto p-4">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Professional AP Test Out</h2>
        <p className="text-lg text-muted-foreground">Real-time dealing environment - 98% accuracy required to pass</p>
      </div>

      {!testActive && !testResults && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <UIComponent className="border-2">
            <CardHeader className="bg-blue-50">
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-600" />
                Practice Mode
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">30 questions with immediate feedback</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Live dealing environment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Learn as you go</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">All skill areas tested</span>
                </div>
              </div>
              <Button onClick={() => startTest("practice")} className="w-full" size="lg">
                Start Practice Mode
              </Button>
            </CardContent>
          </UIComponent>

          <UIComponent className="border-2 border-red-200">
            <CardHeader className="bg-red-50">
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Official Test
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">50 questions - No feedback</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">98% accuracy required to pass</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Professional certification standard</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Comprehensive performance report</span>
                </div>
              </div>
              <Button onClick={() => startTest("test")} variant="destructive" className="w-full" size="lg">
                Start Official Test
              </Button>
            </CardContent>
          </UIComponent>
        </div>
      )}

      {testActive && (
        <div className="space-y-4">
          {/* Progress Bar */}
          <UIComponent>
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">
                    {testMode === "practice" ? "Practice Mode" : "Official Test"} Progress
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {questions.length}/{testMode === "practice" ? 30 : 50} questions
                  </span>
                </div>
                <Progress value={testProgress} className="w-full h-3" />
              </div>
            </CardContent>
          </UIComponent>

          {/* Live Count Dashboard */}
          <UIComponent className="bg-gradient-to-r from-blue-50 to-green-50">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5" />
                Live Count Tracker
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600">{runningCount}</div>
                  <div className="text-xs text-muted-foreground">Running Count</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600">
                    {trueCount > 0 ? "+" : ""}
                    {trueCount}
                  </div>
                  <div className="text-xs text-muted-foreground">True Count</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">{decksRemaining.toFixed(1)}</div>
                  <div className="text-xs text-muted-foreground">Decks Left</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-600">{penetration.toFixed(0)}%</div>
                  <div className="text-xs text-muted-foreground">Penetration</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-600">{handNumber}</div>
                  <div className="text-xs text-muted-foreground">Hands Dealt</div>
                </div>
              </div>
            </CardContent>
          </UIComponent>

          {/* Current Table View */}
          {dealingActive && currentHands.length > 0 && (
            <UIComponent className="bg-green-900 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 justify-between">
                  <span className="text-lg">Live Table</span>
                  <Badge variant="secondary" className="bg-green-700">
                    <Play className="h-3 w-3 mr-1" />
                    Dealing
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Dealer */}
                <div className="border-t border-green-700 pt-3">
                  <p className="text-xs mb-2 text-green-300">Dealer</p>
                  <div className="flex gap-2 justify-center">
                    {currentHands
                      .filter((h) => h.isDealer)
                      .map((hand, idx) =>
                        hand.cards.map((card, cardIdx) => (
                          <PlayingCard key={`${idx}-${cardIdx}`} value={card.value} suit={card.suit} size="small" />
                        )),
                      )}
                  </div>
                </div>

                {/* Players */}
                <div className="grid grid-cols-3 gap-4">
                  {currentHands
                    .filter((h) => !h.isDealer)
                    .map((hand, idx) => (
                      <div key={idx} className="text-center">
                        <p className="text-xs mb-2 text-green-300">Player {idx + 1}</p>
                        <div className="flex gap-1 justify-center mb-1">
                          {hand.cards.map((card, cardIdx) => (
                            <PlayingCard key={`${idx}-${cardIdx}`} value={card.value} suit={card.suit} size="small" />
                          ))}
                        </div>
                        <Badge variant="outline" className="bg-green-800 text-white text-xs">
                          ${hand.bet}
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </UIComponent>
          )}

          {/* Current Question */}
          {currentQuestion && !showingFeedback && (
            <UIComponent className="border-4 border-blue-500 shadow-lg">
              <CardHeader className="bg-blue-50">
                <CardTitle className="flex items-center gap-2 justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    Question {currentQuestion.id}
                  </div>
                  <Badge variant="outline" className="text-sm">
                    {currentQuestion.type.replace("_", " ").toUpperCase()}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-6">
                <p className="text-xl font-semibold text-center">{currentQuestion.question}</p>

                {currentQuestion.type === "playing_deviation" ? (
                  <div className="grid grid-cols-2 gap-3">
                    {["Hit", "Stand", "Double", "Split"].map((action) => (
                      <Button
                        key={action}
                        onClick={() => {
                          setUserAnswer(action)
                          setTimeout(() => submitAnswer(), 100)
                        }}
                        variant={userAnswer === action ? "default" : "outline"}
                        size="lg"
                        className="text-lg h-16"
                      >
                        {action}
                      </Button>
                    ))}
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <Input
                      type="number"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      className="flex-1 text-xl text-center h-16"
                      placeholder="Your answer"
                      onKeyPress={(e) => e.key === "Enter" && submitAnswer()}
                      autoFocus
                    />
                    <Button onClick={submitAnswer} disabled={!userAnswer} size="lg" className="px-12 h-16 text-lg">
                      Submit
                    </Button>
                  </div>
                )}
              </CardContent>
            </UIComponent>
          )}

          {/* Feedback (Practice Mode Only) */}
          {showingFeedback && testMode === "practice" && (
            <UIComponent
              className={`border-4 ${feedbackCorrect ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
            >
              <CardContent className="p-8 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  {feedbackCorrect ? (
                    <>
                      <CheckCircle className="h-12 w-12 text-green-600" />
                      <span className="text-3xl font-bold text-green-600">Correct!</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-12 w-12 text-red-600" />
                      <span className="text-3xl font-bold text-red-600">Incorrect</span>
                    </>
                  )}
                </div>
                {!feedbackCorrect && (
                  <p className="text-xl">
                    Correct answer: <span className="font-bold">{currentQuestion?.correctAnswer}</span>
                  </p>
                )}
              </CardContent>
            </UIComponent>
          )}
        </div>
      )}

      {testResults && (
        <UIComponent className="border-4 border-blue-500">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-green-50">
            <CardTitle className="flex items-center gap-3 text-2xl">
              {testResults.passed ? (
                <CheckCircle className="h-8 w-8 text-green-600" />
              ) : (
                <AlertCircle className="h-8 w-8 text-red-600" />
              )}
              Test Results - {testMode === "practice" ? "Practice Mode" : "Official Test"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="text-center space-y-3">
              <div className="text-6xl font-bold">
                <span className={testResults.passed ? "text-green-600" : "text-red-600"}>
                  {testResults.score.toFixed(1)}%
                </span>
              </div>
              <Badge
                variant={testResults.passed ? "default" : "destructive"}
                className="text-2xl px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600"
              >
                {testResults.passed ? "✓ PASSED" : "✗ FAILED"}
              </Badge>
              <p className="text-muted-foreground">
                Average response time: {testResults.avgTimePerQuestion.toFixed(1)}s per question
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="text-4xl font-bold text-green-600">
                  {
                    testResults.questions.filter((q) => {
                      if (q.type === "playing_deviation") {
                        return (q.userAnswer as string)?.toLowerCase() === (q.correctAnswer as string).toLowerCase()
                      }
                      const tolerance = q.type === "betting" ? 0 : 1
                      return Math.abs((q.userAnswer as number) - (q.correctAnswer as number)) <= tolerance
                    }).length
                  }
                </div>
                <div className="text-sm text-muted-foreground">Correct</div>
              </div>
              <div className="p-4 bg-red-50 rounded-lg">
                <div className="text-4xl font-bold text-red-600">
                  {
                    testResults.questions.filter((q) => {
                      if (q.type === "playing_deviation") {
                        return (q.userAnswer as string)?.toLowerCase() !== (q.correctAnswer as string).toLowerCase()
                      }
                      const tolerance = q.type === "betting" ? 0 : 1
                      return Math.abs((q.userAnswer as number) - (q.correctAnswer as number)) > tolerance
                    }).length
                  }
                </div>
                <div className="text-sm text-muted-foreground">Incorrect</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-4xl font-bold text-blue-600">{testResults.questions.length}</div>
                <div className="text-sm text-muted-foreground">Total</div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-center text-xl">Performance Breakdown</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(testResults.accuracyByType).map(([type, accuracy]) => (
                  <div key={type} className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">{accuracy.toFixed(0)}%</div>
                    <div className="text-xs text-muted-foreground mt-1">{type.replace("_", " ").toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={resetTest} className="flex-1" size="lg">
                Take Test Again
              </Button>
              <Button variant="outline" onClick={resetTest} className="flex-1 bg-transparent" size="lg">
                Return to Menu
              </Button>
            </div>
          </CardContent>
        </UIComponent>
      )}
    </div>
  )
}
