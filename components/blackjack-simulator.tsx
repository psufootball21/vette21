"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card as UIComponentCard, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import PlayingCard from "./playing-card"
import ChipStack from "./chip-stack"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useSoundEffects } from "@/hooks/use-sound-effects"

// --- TYPE DEFINITIONS AND CONSTANTS ---
type Card = {
  value: string
  suit: string
  numericValue: number
}

type Hand = Card[]

type GameState = "betting" | "playing" | "dealer-turn" | "result"

type MissedHand = {
  playerHand: Hand
  dealerUpCard: Card
  runningCount: number
  decksRemaining: number
  correctAction: string
  playerAction: string
  timestamp: number
}

// Top 30 Deviations based on BJA (Blackjack Apprenticeship) standards
const TOP_30_DEVIATIONS = [
  { hand: "insurance", dealerCard: "A", tc: 3, action: "insure", description: "Take Insurance at TC +3 or higher" },
  { hand: "16", dealerCard: "10", tc: 0, action: "stand", description: "Stand on 16 vs 10 at TC 0 or higher" },
  { hand: "16", dealerCard: "9", tc: 5, action: "stand", description: "Stand on 16 vs 9 at TC +5 or higher" },
  { hand: "15", dealerCard: "10", tc: 4, action: "stand", description: "Stand on 15 vs 10 at TC +4 or higher" },
  { hand: "13", dealerCard: "2", tc: -1, action: "hit", description: "Hit 13 vs 2 at TC -1 or lower" },
  { hand: "13", dealerCard: "3", tc: -2, action: "hit", description: "Hit 13 vs 3 at TC -2 or lower" },
  { hand: "12", dealerCard: "2", tc: 3, action: "stand", description: "Stand on 12 vs 2 at TC +3 or higher" },
  { hand: "12", dealerCard: "3", tc: 2, action: "stand", description: "Stand on 12 vs 3 at TC +2 or higher" },
  { hand: "12", dealerCard: "4", tc: 0, action: "stand", description: "Stand on 12 vs 4 at TC 0 or higher" },
  { hand: "12", dealerCard: "5", tc: -2, action: "hit", description: "Hit 12 vs 5 at TC -2 or lower" },
  { hand: "12", dealerCard: "6", tc: -1, action: "hit", description: "Hit 12 vs 6 at TC -1 or lower" },
  { hand: "11", dealerCard: "A", tc: 1, action: "double", description: "Double 11 vs A at TC +1 or higher" },
  { hand: "10", dealerCard: "10", tc: 4, action: "double", description: "Double 10 vs 10 at TC +4 or higher" },
  { hand: "10", dealerCard: "A", tc: 4, action: "double", description: "Double 10 vs A at TC +4 or higher" },
  { hand: "9", dealerCard: "2", tc: 1, action: "double", description: "Double 9 vs 2 at TC +1 or higher" },
  { hand: "9", dealerCard: "7", tc: 3, action: "double", description: "Double 9 vs 7 at TC +3 or higher" },
  { hand: "A,8", dealerCard: "6", tc: 1, action: "double", description: "Double soft 19 vs 6 at TC +1 or higher" },
  { hand: "A,8", dealerCard: "5", tc: 1, action: "double", description: "Double soft 19 vs 5 at TC +1 or higher" },
  { hand: "A,8", dealerCard: "4", tc: 3, action: "double", description: "Double soft 19 vs 4 at TC +3 or higher" },
  { hand: "15", dealerCard: "10", tc: 0, action: "surrender", description: "Surrender 15 vs 10 at TC 0 or higher" },
  { hand: "15", dealerCard: "9", tc: 2, action: "surrender", description: "Surrender 15 vs 9 at TC +2 or higher" },
  { hand: "15", dealerCard: "A", tc: 1, action: "surrender", description: "Surrender 15 vs A at TC +1 or higher" },
  { hand: "14", dealerCard: "10", tc: 3, action: "surrender", description: "Surrender 14 vs 10 at TC +3 or higher" },
  { hand: "7,7", dealerCard: "10", tc: 4, action: "split", description: "Split 7,7 vs 10 at TC +4 or higher" },
  { hand: "10,10", dealerCard: "6", tc: 5, action: "split", description: "Split 10,10 vs 6 at TC +5 or higher" },
  { hand: "10,10", dealerCard: "5", tc: 5, action: "split", description: "Split 10,10 vs 5 at TC +5 or higher" },
  { hand: "A,7", dealerCard: "2", tc: 1, action: "double", description: "Double soft 18 vs 2 at TC +1 or higher" },
  { hand: "16", dealerCard: "A", tc: 0, action: "surrender", description: "Surrender 16 vs A at TC 0 or higher" },
  { hand: "8", dealerCard: "6", tc: 2, action: "double", description: "Double 8 vs 6 at TC +2 or higher" },
  { hand: "8", dealerCard: "5", tc: 3, action: "double", description: "Double 8 vs 5 at TC +3 or higher" },
]

export default function BlackjackSimulator() {
  const soundEffects = useSoundEffects()

  // --- GAME STATE ---
  const [deck, setDeck] = useState<Card[]>([])
  const [playerHands, setPlayerHands] = useState<Hand[]>([])
  const [dealerHand, setDealerHand] = useState<Hand>([])
  const [currentHandIndex, setCurrentHandIndex] = useState(0)
  const [gameState, setGameState] = useState<GameState>("betting")
  const [message, setMessage] = useState("")
  const [runningCount, setRunningCount] = useState(0)
  const [decksRemaining, setDecksRemaining] = useState(6)
  const [playerMoney, setPlayerMoney] = useState(10000)
  const [currentBet, setCurrentBet] = useState(100)
  const [showActions, setShowActions] = useState(true)
  const [correctStreak, setCorrectStreak] = useState(0)
  const [incorrectCount, setIncorrectCount] = useState(0)
  const [actionHistory, setActionHistory] = useState<string[]>([])
  const [showExplanation, setShowExplanation] = useState(false)
  const [explanation, setExplanation] = useState("")
  const [numDecks, setNumDecks] = useState(6)
  const [penetration, setPenetration] = useState(75)
  const [deviationOnlyMode, setDeviationOnlyMode] = useState(false)
  const [showCountOverlay, setShowCountOverlay] = useState(true)
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(true)
  const [handComplete, setHandComplete] = useState<boolean[]>([false])
  const [missedHands, setMissedHands] = useState<MissedHand[]>([])
  const [handsUntilReview, setHandsUntilReview] = useState(0)

  const suits = ["Hearts", "Diamonds", "Clubs", "Spades"]
  const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

  // --- CARD AND HAND LOGIC ---
  const getCardValue = (card: Card): number => {
    if (card.value === "A") return 11
    if (["J", "Q", "K"].includes(card.value)) return 10
    return Number.parseInt(card.value)
  }

  const getHandValue = (hand: Hand): { value: number; soft: boolean } => {
    let value = 0
    let aces = 0

    for (const card of hand) {
      const cardValue = getCardValue(card)
      value += cardValue
      if (card.value === "A") aces += 1
    }

    while (value > 21 && aces > 0) {
      value -= 10
      aces -= 1
    }

    return { value, soft: aces > 0 }
  }

  const getHiLoValue = (card: Card): number => {
    const value = card.value
    if (["2", "3", "4", "5", "6"].includes(value)) return 1
    if (["10", "J", "Q", "K", "A"].includes(value)) return -1
    return 0
  }

  const updateRunningCount = (cards: Card[]) => {
    let count = runningCount
    cards.forEach((card) => {
      count += getHiLoValue(card)
    })
    setRunningCount(count)
  }

  const getTrueCount = (): number => {
    if (decksRemaining === 0) return 0
    const totalCardsInDecks = numDecks * 52
    const cardsDrawn = totalCardsInDecks - deck.length
    const decksRemainingForTC = Math.max(1, (totalCardsInDecks - cardsDrawn) / 52)
    return Math.round((runningCount / decksRemainingForTC) * 2) / 2
  }

  const createDeck = (): Card[] => {
    const newDeck: Card[] = []
    for (let i = 0; i < numDecks; i++) {
      for (const suit of suits) {
        for (const value of values) {
          newDeck.push({
            value,
            suit,
            numericValue: getCardValue({ value, suit, numericValue: 0 }),
          })
        }
      }
    }
    return shuffleDeck(newDeck)
  }

  const shuffleDeck = (deck: Card[]): Card[] => {
    const shuffled = [...deck]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const dealCard = (currentDeck: Card[]): { card: Card; remaining: Card[] } => {
    if (currentDeck.length === 0) {
      const newDeck = createDeck()
      return { card: newDeck[0], remaining: newDeck.slice(1) }
    }
    return { card: currentDeck[0], remaining: currentDeck.slice(1) }
  }

  // --- MISSED HAND REPLAY LOGIC ---
  const recreateMissedHand = (missedHand: MissedHand) => {
    // Set the exact game state from the missed hand
    setPlayerHands([missedHand.playerHand])
    setDealerHand([missedHand.dealerUpCard, { value: "?", suit: "hidden", numericValue: 0 }])
    setRunningCount(missedHand.runningCount)
    setDecksRemaining(missedHand.decksRemaining)
    setCurrentHandIndex(0)
    setGameState("playing")
    setActionHistory([])
    setShowExplanation(false)
    setHandComplete([false])
    setMessage("🔄 Review: This is a hand you missed earlier. Try again!")
  }

  // --- DEVIATION AND STRATEGY LOGIC ---
  const generateDeviationHand = () => {
    const deviation = TOP_30_DEVIATIONS[Math.floor(Math.random() * TOP_30_DEVIATIONS.length)]

    let playerHand: Hand = []
    let dealerCard: Card

    const dealerValue = deviation.dealerCard
    const dealerSuit = suits[Math.floor(Math.random() * suits.length)]
    dealerCard = {
      value: dealerValue,
      suit: dealerSuit,
      numericValue: dealerValue === "A" ? 11 : Number.parseInt(dealerValue) || 10,
    }

    if (deviation.hand === "insurance") {
      const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
      const card2 = { value: "9", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 9 }
      playerHand = [card1, card2]
    } else if (deviation.hand.includes(",")) {
      const [val1, val2] = deviation.hand.split(",")
      const card1 = {
        value: val1,
        suit: suits[Math.floor(Math.random() * suits.length)],
        numericValue: val1 === "A" ? 11 : Number.parseInt(val1),
      }
      const card2 = {
        value: val2,
        suit: suits[Math.floor(Math.random() * suits.length)],
        numericValue: val2 === "A" ? 11 : Number.parseInt(val2),
      }
      playerHand = [card1, card2]
    } else {
      const targetValue = Number.parseInt(deviation.hand)

      if (targetValue === 16) {
        const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
        const card2 = { value: "6", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 6 }
        playerHand = [card1, card2]
      } else if (targetValue === 15) {
        const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
        const card2 = { value: "5", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 5 }
        playerHand = [card1, card2]
      } else if (targetValue === 14) {
        const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
        const card2 = { value: "4", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 4 }
        playerHand = [card1, card2]
      } else if (targetValue === 13) {
        const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
        const card2 = { value: "3", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 3 }
        playerHand = [card1, card2]
      } else if (targetValue === 12) {
        const card1 = { value: "10", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 10 }
        const card2 = { value: "2", suit: suits[Math.floor(Math.random() * suits.length)], numericValue: 2 }
        playerHand = [card1, card2]
      } else if (targetValue === 11) {
        const combinations = [
          [9, 2],
          [8, 3],
          [7, 4],
          [6, 5],
        ]
        const combo = combinations[Math.floor(Math.random() * combinations.length)]
        const card1 = {
          value: combo[0].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[0],
        }
        const card2 = {
          value: combo[1].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[1],
        }
        playerHand = [card1, card2]
      } else if (targetValue === 10) {
        const combinations = [
          [8, 2],
          [7, 3],
          [6, 4],
          [5, 5],
        ]
        const combo = combinations[Math.floor(Math.random() * combinations.length)]
        const card1 = {
          value: combo[0].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[0],
        }
        const card2 = {
          value: combo[1].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[1],
        }
        playerHand = [card1, card2]
      } else if (targetValue === 9) {
        const combinations = [
          [7, 2],
          [6, 3],
          [5, 4],
        ]
        const combo = combinations[Math.floor(Math.random() * combinations.length)]
        const card1 = {
          value: combo[0].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[0],
        }
        const card2 = {
          value: combo[1].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[1],
        }
        playerHand = [card1, card2]
      } else if (targetValue === 8) {
        const combinations = [
          [6, 2],
          [5, 3],
          [4, 4],
        ]
        const combo = combinations[Math.floor(Math.random() * combinations.length)]
        const card1 = {
          value: combo[0].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[0],
        }
        const card2 = {
          value: combo[1].toString(),
          suit: suits[Math.floor(Math.random() * suits.length)],
          numericValue: combo[1],
        }
        playerHand = [card1, card2]
      }
    }

    const targetTC = deviation.tc
    const tcVariance = Math.random() * 2 - 1
    const actualTC = targetTC + tcVariance

    const decksLeft = 4 + Math.random() * 2
    const neededRC = Math.round(actualTC * decksLeft)

    setRunningCount(neededRC)
    setDecksRemaining(Number.parseFloat(decksLeft.toFixed(1)))

    setPlayerHands([playerHand])
    setDealerHand([dealerCard, { value: "?", suit: "hidden", numericValue: 0 }])
    setCurrentHandIndex(0)
    setGameState("playing")
    setActionHistory([])
    setShowExplanation(false)
    setHandComplete([false])

    setMessage(`Deviation Scenario: ${deviation.description}`)
  }

  const startNewHand = () => {
    // Check if we should replay a missed hand
    if (handsUntilReview > 0) {
      setHandsUntilReview(handsUntilReview - 1)

      // If countdown reached 0 and we have missed hands, replay one
      if (handsUntilReview === 1 && missedHands.length > 0) {
        const missedHand = missedHands[0]
        setMissedHands(missedHands.slice(1)) // Remove this hand from the queue
        recreateMissedHand(missedHand)
        return
      }
    }

    if (deviationOnlyMode) {
      generateDeviationHand()
      return
    }

    let newDeck = [...deck]
    const cutCardPosition = Math.floor((numDecks * 52 * penetration) / 100)
    if (newDeck.length < cutCardPosition || newDeck.length < 20) {
      newDeck = createDeck()
      setRunningCount(0)
      setMessage("Shuffling deck...")
      setTimeout(() => setMessage(""), 1500)
    }

    const cards: Card[] = []
    for (let i = 0; i < 4; i++) {
      const { card, remaining } = dealCard(newDeck)
      cards.push(card)
      newDeck = remaining
    }

    updateRunningCount(cards)

    setPlayerHands([[cards[0], cards[2]]])
    setDealerHand([cards[1], { value: "?", suit: "hidden", numericValue: 0 }])
    setDeck(newDeck)
    setCurrentHandIndex(0)
    setGameState("playing")
    setDecksRemaining(Number.parseFloat((newDeck.length / 52).toFixed(1)))
    setActionHistory([])
    setShowExplanation(false)
    setHandComplete([false])
    setMessage("")
  }

  const placeBet = (amount: number) => {
    if (amount <= playerMoney) {
      setCurrentBet(amount)
      startNewHand()
    }
  }

  const checkCorrectAction = (action: string): boolean => {
    const currentHand = playerHands[currentHandIndex]
    const handValue = getHandValue(currentHand)
    const dealerUpCard = dealerHand[0]
    const dealerValue = dealerUpCard.value
    const trueCount = getTrueCount()
    const isDealer10 = ["10", "J", "Q", "K"].includes(dealerValue)

    const isSoft = handValue.soft
    const isPair = currentHand.length === 2 && currentHand[0].value === currentHand[1].value
    const canDouble = currentHand.length === 2

    // Insurance logic - BJA Standard
    if (dealerValue === "A" && currentHand.length === 2 && action === "insurance") {
      const insuranceTC = numDecks === 2 ? 2.5 : 3
      return trueCount >= insuranceTC
    }

    // Surrender logic - BJA Standard (Fab 4)
    if (action === "surrender" && currentHand.length === 2) {
      // 16 vs 9, 10, A
      if (handValue.value === 16) {
        if (isDealer10) return true // Always surrender 16 vs 10
        if (dealerValue === "9") return true // Always surrender 16 vs 9
        if (dealerValue === "A") return true // Always surrender 16 vs A
      }
      // 15 vs 10
      if (handValue.value === 15 && isDealer10) return true // Always surrender 15 vs 10

      // With deviations
      if (handValue.value === 15 && dealerValue === "9" && trueCount >= 2) return true
      if (handValue.value === 15 && dealerValue === "A" && trueCount >= 1) return true
      if (handValue.value === 14 && isDealer10 && trueCount >= 3) return true

      return false
    }

    // Pairs - BJA Standard
    if (isPair) {
      const pairValue = currentHand[0].value

      // Always split
      if (pairValue === "A") return action === "split"
      if (pairValue === "8") return action === "split"

      // Never split (treat as hard 20)
      if (["10", "J", "Q", "K"].includes(pairValue)) {
        // Deviation: Split 10s vs 5 or 6 at TC +5
        if ((dealerValue === "5" || dealerValue === "6") && trueCount >= 5) return action === "split"
        return action === "stand"
      }

      // 9,9 - Split vs 2-6, 8-9, Stand vs 7, 10, A
      if (pairValue === "9") {
        if (["2", "3", "4", "5", "6", "8", "9"].includes(dealerValue)) return action === "split"
        if (["7", "10", "J", "Q", "K", "A"].includes(dealerValue)) return action === "stand"
      }

      // 7,7 - Split vs 2-7, Hit vs 8-A
      if (pairValue === "7") {
        if (["2", "3", "4", "5", "6", "7"].includes(dealerValue)) return action === "split"
        // Deviation: Split 7,7 vs 10 at TC +4
        if (isDealer10 && trueCount >= 4) return action === "split"
        return action === "hit"
      }

      // 6,6 - Split vs 2-6, Hit vs 7-A
      if (pairValue === "6") {
        if (["2", "3", "4", "5", "6"].includes(dealerValue)) return action === "split"
        return action === "hit"
      }

      // 5,5 - Never split, treat as hard 10
      if (pairValue === "5") {
        if (["2", "3", "4", "5", "6", "7", "8", "9"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }

      // 4,4 - Split vs 5-6, Hit otherwise
      if (pairValue === "4") {
        if (["5", "6"].includes(dealerValue)) return action === "split"
        return action === "hit"
      }

      // 3,3 and 2,2 - Split vs 2-7, Hit vs 8-A
      if (["3", "2"].includes(pairValue)) {
        if (["2", "3", "4", "5", "6", "7"].includes(dealerValue)) return action === "split"
        return action === "hit"
      }
    }

    // Soft Totals - BJA Standard
    if (isSoft) {
      const softValue = handValue.value

      // Soft 20 (A,9) - Always stand
      if (softValue === 20) return action === "stand"

      // Soft 19 (A,8) - Stand, but double vs 6 with deviation
      if (softValue === 19) {
        if (dealerValue === "6" && trueCount >= 1 && canDouble) return action === "double"
        if (dealerValue === "5" && trueCount >= 1 && canDouble) return action === "double"
        if (dealerValue === "4" && trueCount >= 3 && canDouble) return action === "double"
        return action === "stand"
      }

      // Soft 18 (A,7) - Double vs 3-6, Stand vs 2,7,8, Hit vs 9,10,A
      if (softValue === 18) {
        if (["3", "4", "5", "6"].includes(dealerValue) && canDouble) return action === "double"
        if (["2", "7", "8"].includes(dealerValue)) return action === "stand"
        // Deviation: Double A,7 vs 2 at TC +1
        if (dealerValue === "2" && trueCount >= 1 && canDouble) return action === "double"
        if (["9", "10", "J", "Q", "K", "A"].includes(dealerValue)) return action === "hit"
      }

      // Soft 17 (A,6) - Double vs 3-6, Hit otherwise
      if (softValue === 17) {
        if (["3", "4", "5", "6"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }

      // Soft 16 (A,5) - Double vs 4-6, Hit otherwise
      if (softValue === 16) {
        if (["4", "5", "6"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }

      // Soft 15 (A,4) - Double vs 4-6, Hit otherwise
      if (softValue === 15) {
        if (["4", "5", "6"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }

      // Soft 14 (A,3) - Double vs 5-6, Hit otherwise
      if (softValue === 14) {
        if (["5", "6"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }

      // Soft 13 (A,2) - Double vs 5-6, Hit otherwise
      if (softValue === 13) {
        if (["5", "6"].includes(dealerValue) && canDouble) return action === "double"
        return action === "hit"
      }
    }

    // Hard Totals - BJA Standard
    const hardValue = handValue.value

    // 17-20 - Always stand
    if (hardValue >= 17) return action === "stand"

    // 16 - Stand vs 2-6, Hit vs 7-A (surrender vs 9,10,A covered above)
    if (hardValue === 16) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return action === "stand"
      // Deviation: Stand on 16 vs 10 at TC 0+
      if (isDealer10 && trueCount >= 0) return action === "stand"
      // Deviation: Stand on 16 vs 9 at TC +5
      if (dealerValue === "9" && trueCount >= 5) return action === "stand"
      return action === "hit"
    }

    // 15 - Stand vs 2-6, Hit vs 7-A (surrender vs 10 covered above)
    if (hardValue === 15) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return action === "stand"
      // Deviation: Stand on 15 vs 10 at TC +4
      if (isDealer10 && trueCount >= 4) return action === "stand"
      return action === "hit"
    }

    // 14 - Stand vs 2-6, Hit vs 7-A
    if (hardValue === 14) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return action === "stand"
      return action === "hit"
    }

    // 13 - Stand vs 2-6, Hit vs 7-A
    if (hardValue === 13) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return action === "stand"
      // Deviation: Hit 13 vs 2 at TC -1 or lower
      if (dealerValue === "2" && trueCount <= -1) return action === "hit"
      // Deviation: Hit 13 vs 3 at TC -2 or lower
      if (dealerValue === "3" && trueCount <= -2) return action === "hit"
      return action === "hit"
    }

    // 12 - Hit vs 2-3, Stand vs 4-6, Hit vs 7-A
    if (hardValue === 12) {
      if (["4", "5", "6"].includes(dealerValue)) return action === "stand"
      // Deviations for 12
      if (dealerValue === "2" && trueCount >= 3) return action === "stand"
      if (dealerValue === "3" && trueCount >= 2) return action === "stand"
      if (dealerValue === "5" && trueCount <= -2) return action === "hit"
      if (dealerValue === "6" && trueCount <= -1) return action === "hit"
      return action === "hit"
    }

    // 11 - Always double (or hit if can't double)
    if (hardValue === 11) {
      if (canDouble) {
        // Deviation: Double 11 vs A at TC +1
        if (dealerValue === "A" && trueCount >= 1) return action === "double"
        if (dealerValue !== "A") return action === "double"
      }
      return action === "hit"
    }

    // 10 - Double vs 2-9, Hit vs 10-A
    if (hardValue === 10) {
      if (canDouble) {
        if (["2", "3", "4", "5", "6", "7", "8", "9"].includes(dealerValue)) return action === "double"
        // Deviation: Double 10 vs 10 at TC +4
        if (isDealer10 && trueCount >= 4) return action === "double"
        // Deviation: Double 10 vs A at TC +4
        if (dealerValue === "A" && trueCount >= 4) return action === "double"
      }
      return action === "hit"
    }

    // 9 - Double vs 3-6, Hit otherwise
    if (hardValue === 9) {
      if (canDouble) {
        if (["3", "4", "5", "6"].includes(dealerValue)) return action === "double"
        // Deviation: Double 9 vs 2 at TC +1
        if (dealerValue === "2" && trueCount >= 1) return action === "double"
        // Deviation: Double 9 vs 7 at TC +3
        if (dealerValue === "7" && trueCount >= 3) return action === "double"
      }
      return action === "hit"
    }

    // 8 - Always hit (except deviations)
    if (hardValue === 8) {
      if (canDouble) {
        // Deviation: Double 8 vs 6 at TC +2
        if (dealerValue === "6" && trueCount >= 2) return action === "double"
        // Deviation: Double 8 vs 5 at TC +3
        if (dealerValue === "5" && trueCount >= 3) return action === "double"
      }
      return action === "hit"
    }

    // 5-7 - Always hit
    if (hardValue <= 7) return action === "hit"

    return action === "hit"
  }

  const generateExplanation = (correctAction: string): string => {
    const currentHand = playerHands[currentHandIndex]
    const handValue = getHandValue(currentHand)
    const dealerUpCard = dealerHand[0]
    const dealerValue = dealerUpCard.value
    const trueCount = getTrueCount()
    const isDealer10 = ["10", "J", "Q", "K"].includes(dealerValue)

    let explanation = `**Correct Action: ${correctAction.toUpperCase()}**\n\n`

    explanation += `**Current Situation:**\n- Your Hand: ${handValue.soft ? "Soft" : "Hard"} ${handValue.value}\n- Dealer Up Card: ${dealerValue}\n- Running Count: ${runningCount > 0 ? "+" : ""}${runningCount}\n- True Count: ${trueCount > 0 ? "+" : ""}${trueCount}\n- Decks Remaining: ${decksRemaining}\n\n`

    explanation += `**BJA Basic Strategy:** `

    if (correctAction === "stand") {
      explanation += `Stand on ${handValue.soft ? "soft" : "hard"} ${handValue.value} vs dealer ${dealerValue}.\n`
      if (handValue.value === 16 && isDealer10 && trueCount >= 0) {
        explanation += `\n**AP Deviation Applied:** Standing on 16 vs 10 because TC is ${trueCount >= 0 ? "+" : ""}${trueCount} (stand at TC 0 or higher). This is part of the "Illustrious 18".\n`
      }
      if (handValue.value === 15 && isDealer10 && trueCount >= 4) {
        explanation += `\n**AP Deviation Applied:** Standing on 15 vs 10 because TC is ${trueCount >= 0 ? "+" : ""}${trueCount} (stand at TC +4 or higher).\n`
      }
      if (handValue.value === 12) {
        explanation += `\n**Note:** 12 vs 2 or 3 has important deviations based on true count.\n`
      }
    } else if (correctAction === "hit") {
      explanation += `Hit on ${handValue.soft ? "soft" : "hard"} ${handValue.value} vs dealer ${dealerValue}.\n`
      if (handValue.value === 13 && dealerValue === "2" && trueCount <= -1) {
        explanation += `\n**AP Deviation Applied:** Hitting 13 vs 2 because TC is ${trueCount} (hit at TC -1 or lower).\n`
      }
    } else if (correctAction === "double") {
      explanation += `Double down on ${handValue.soft ? "soft" : "hard"} ${handValue.value} vs dealer ${dealerValue}.\n`
      if (handValue.value === 11 && dealerValue === "A" && trueCount >= 1) {
        explanation += `\n**AP Deviation Applied:** Doubling 11 vs A because TC is ${trueCount >= 0 ? "+" : ""}${trueCount} (double at TC +1 or higher). This is one of the "Illustrious 18".\n`
      }
    } else if (correctAction === "split") {
      explanation += `Split your pair vs dealer ${dealerValue}.\n`
      if (currentHand[0].value === "7" && isDealer10 && trueCount >= 4) {
        explanation += `\n**AP Deviation Applied:** Splitting 7,7 vs 10 because TC is ${trueCount >= 0 ? "+" : ""}${trueCount} (split at TC +4 or higher).\n`
      }
    } else if (correctAction === "surrender") {
      explanation += `Surrender is the best play here to minimize losses vs dealer ${dealerValue}.\n`
      if (handValue.value === 15 && isDealer10) {
        explanation += `\n**Fab 4 Surrender:** This is one of the four most important surrender plays. Always surrender 15 vs 10.\n`
      }
      if (handValue.value === 16) {
        explanation += `\n**Fab 4 Surrender:** This is one of the four most important surrender plays. Always surrender 16 vs 9, 10, or A.\n`
      }
    } else if (correctAction === "insurance") {
      explanation += `**AP Decision:** Take insurance at TC ${trueCount >= 0 ? "+" : ""}${trueCount}.\n`
      const insuranceTC = numDecks === 2 ? 2.5 : 3
      explanation += `Insurance becomes profitable at TC +${insuranceTC} for ${numDecks}-deck games. This is the MOST IMPORTANT card counting play.\n`
    }

    explanation += `\n**Key BJA Deviations for This Scenario:**\n`

    if (handValue.value === 16 && isDealer10) {
      explanation += `- **Illustrious 18:** Stand on 16 vs 10 at TC 0 or higher (basic strategy says hit)\n`
      explanation += `- **Fab 4:** Always surrender 16 vs 9, 10, A when surrender is available\n`
    }
    if (handValue.value === 15 && isDealer10) {
      explanation += `- **Fab 4:** Always surrender 15 vs 10 (most important surrender play)\n`
      explanation += `- Stand on 15 vs 10 at TC +4 or higher (if surrender not available)\n`
    }
    if (handValue.value === 12) {
      explanation += `- Stand on 12 vs 2 at TC +3 or higher\n`
      explanation += `- Stand on 12 vs 3 at TC +2 or higher\n`
      explanation += `- Stand on 12 vs 4 at TC 0 or higher\n`
    }
    if (handValue.value === 11 && dealerValue === "A") {
      explanation += `- **Illustrious 18:** Double 11 vs A at TC +1 or higher\n`
    }
    if (dealerValue === "A") {
      const insuranceTC = numDecks === 2 ? 2.5 : 3
      explanation += `- **Most Important Play:** Take insurance at TC +${insuranceTC} or higher\n`
    }

    explanation += `\n**Remember:** BJA teaches that mastering basic strategy is essential before learning deviations. The "Illustrious 18" and "Fab 4" are the most profitable deviations to learn first.`

    return explanation
  }

  const handleAction = (action: string) => {
    const isCorrect = checkCorrectAction(action)
    const newHistory = [...actionHistory, action]
    setActionHistory(newHistory)

    if (!isCorrect) {
      const correctAction = determineCorrectAction()

      // Store this missed hand for later review
      const missedHand: MissedHand = {
        playerHand: [...playerHands[currentHandIndex]],
        dealerUpCard: { ...dealerHand[0] },
        runningCount: runningCount,
        decksRemaining: decksRemaining,
        correctAction: correctAction,
        playerAction: action,
        timestamp: Date.now(),
      }

      setMissedHands([...missedHands, missedHand])

      // Schedule this hand to appear within the next 2-4 hands
      const reviewIn = Math.floor(Math.random() * 3) + 2 // Random between 2 and 4
      setHandsUntilReview(reviewIn)

      setShowExplanation(true)
      setExplanation(generateExplanation(correctAction))
      setIncorrectCount(incorrectCount + 1)
      setMessage(
        `❌ Incorrect! The correct move was: ${correctAction.toUpperCase()}. You'll review this hand in ${reviewIn} hands.`,
      )
      return
    }

    // Correct move
    soundEffects.win()
    setCorrectStreak(correctStreak + 1)

    if (action === "hit") {
      let newDeck = [...deck]
      const { card, remaining } = dealCard(newDeck)
      newDeck = remaining
      updateRunningCount([card])

      const newHands = [...playerHands]
      newHands[currentHandIndex] = [...newHands[currentHandIndex], card]
      setPlayerHands(newHands)
      setDeck(newDeck)
      setDecksRemaining(Number.parseFloat((newDeck.length / 52).toFixed(1)))

      const newHandValue = getHandValue(newHands[currentHandIndex])

      // Check if busted
      if (newHandValue.value > 21) {
        soundEffects.lose()
        setMessage("❌ Busted! Review the correct strategy.")
        setShowExplanation(true)
        setExplanation(generateExplanation("stand"))

        // Mark current hand as complete
        const newHandComplete = [...handComplete]
        newHandComplete[currentHandIndex] = true
        setHandComplete(newHandComplete)

        // Check if all hands are complete
        checkAllHandsComplete(newHandComplete)
        return
      }

      // Check if hand reached 21
      if (newHandValue.value === 21) {
        setMessage("✓ Perfect! You reached 21!")

        // Mark current hand as complete
        const newHandComplete = [...handComplete]
        newHandComplete[currentHandIndex] = true
        setHandComplete(newHandComplete)

        // Check if all hands are complete
        checkAllHandsComplete(newHandComplete)
        return
      }

      // Continue playing - hand is not complete
      setMessage("✓ Correct! Continue playing this hand...")
    } else if (action === "double") {
      let newDeck = [...deck]
      const { card, remaining } = dealCard(newDeck)
      newDeck = remaining
      updateRunningCount([card])

      const newHands = [...playerHands]
      newHands[currentHandIndex] = [...newHands[currentHandIndex], card]
      setPlayerHands(newHands)
      setDeck(newDeck)
      setDecksRemaining(Number.parseFloat((newDeck.length / 52).toFixed(1)))

      const newHandValue = getHandValue(newHands[currentHandIndex])

      // Mark current hand as complete
      const newHandComplete = [...handComplete]
      newHandComplete[currentHandIndex] = true
      setHandComplete(newHandComplete)

      if (newHandValue.value > 21) {
        soundEffects.lose()
        setMessage("❌ Busted after double!")
        setShowExplanation(true)
        setExplanation(generateExplanation("double"))
      } else {
        setMessage("✓ Correct! Hand complete after double.")
      }

      // Check if all hands are complete
      checkAllHandsComplete(newHandComplete)
    } else if (action === "stand") {
      setMessage("✓ Perfect! Hand complete - standing.")

      // Mark current hand as complete
      const newHandComplete = [...handComplete]
      newHandComplete[currentHandIndex] = true
      setHandComplete(newHandComplete)

      // Check if all hands are complete
      checkAllHandsComplete(newHandComplete)
    } else if (action === "surrender") {
      setMessage("✓ Correct! Hand complete - surrendered.")

      // Mark current hand as complete
      const newHandComplete = [...handComplete]
      newHandComplete[currentHandIndex] = true
      setHandComplete(newHandComplete)

      // Check if all hands are complete
      checkAllHandsComplete(newHandComplete)
    } else if (action === "insurance") {
      setMessage("✓ Correct insurance decision! Continue playing...")
      // Insurance doesn't end the hand
    } else if (action === "split") {
      const newHands = [...playerHands]
      const splitHand = newHands[currentHandIndex]
      const hand1 = [splitHand[0]]
      const hand2 = [splitHand[1]]

      const newDeck = [...deck]
      const { card: card1, remaining: remaining1 } = dealCard(newDeck)
      const { card: card2, remaining: remaining2 } = dealCard(remaining1)

      hand1.push(card1)
      hand2.push(card2)

      updateRunningCount([card1, card2])

      // Replace current hand with two split hands
      newHands.splice(currentHandIndex, 1, hand1, hand2)
      setPlayerHands(newHands)
      setDeck(remaining2)
      setDecksRemaining(Number.parseFloat((remaining2.length / 52).toFixed(1)))

      // Update handComplete array for split hands
      const newHandComplete = [...handComplete]
      newHandComplete.splice(currentHandIndex, 1, false, false)
      setHandComplete(newHandComplete)

      setMessage("✓ Correct! Continue with first split hand...")
    }
  }

  const checkAllHandsComplete = (completionStatus: boolean[]) => {
    // Check if all hands are complete
    const allComplete = completionStatus.every((status) => status)

    if (allComplete) {
      // All hands complete, advance to next round
      setTimeout(() => {
        advanceToNextHand()
      }, 1500)
    } else {
      // Move to next incomplete hand
      const nextIncompleteIndex = completionStatus.findIndex((status, index) => index > currentHandIndex && !status)

      if (nextIncompleteIndex !== -1) {
        setTimeout(() => {
          setCurrentHandIndex(nextIncompleteIndex)
          setMessage(`Now playing hand ${nextIncompleteIndex + 1} of ${playerHands.length}`)
        }, 1000)
      }
    }
  }

  const determineCorrectAction = (): string => {
    const currentHand = playerHands[currentHandIndex]
    const handValue = getHandValue(currentHand)
    const dealerUpCard = dealerHand[0]
    const dealerValue = dealerUpCard.value
    const trueCount = getTrueCount()
    const isDealer10 = ["10", "J", "Q", "K"].includes(dealerValue)
    const canDouble = currentHand.length === 2

    // Check surrender first (only on initial hand)
    if (currentHand.length === 2) {
      if (handValue.value === 16 && (isDealer10 || dealerValue === "9" || dealerValue === "A")) return "surrender"
      if (handValue.value === 15 && isDealer10) return "surrender"
    }

    // Check pairs
    if (currentHand.length === 2 && currentHand[0].value === currentHand[1].value) {
      const pairValue = currentHand[0].value
      if (pairValue === "A" || pairValue === "8") return "split"
      if (pairValue === "9" && ["2", "3", "4", "5", "6", "8", "9"].includes(dealerValue)) return "split"
      if (pairValue === "7" && ["2", "3", "4", "5", "6", "7"].includes(dealerValue)) return "split"
      if (pairValue === "6" && ["2", "3", "4", "5", "6"].includes(dealerValue)) return "split"
      if (pairValue === "4" && ["5", "6"].includes(dealerValue)) return "split"
      if (["3", "2"].includes(pairValue) && ["2", "3", "4", "5", "6", "7"].includes(dealerValue)) return "split"
    }

    // Check soft totals
    if (handValue.soft) {
      if (handValue.value >= 19) return "stand"
      if (handValue.value === 18) {
        if (["3", "4", "5", "6"].includes(dealerValue) && canDouble) return "double"
        if (["2", "7", "8"].includes(dealerValue)) return "stand"
        return "hit"
      }
      if (handValue.value === 17 && ["3", "4", "5", "6"].includes(dealerValue) && canDouble) return "double"
      if (handValue.value === 16 && ["4", "5", "6"].includes(dealerValue) && canDouble) return "double"
      if (handValue.value === 15 && ["4", "5", "6"].includes(dealerValue) && canDouble) return "double"
      if (handValue.value === 14 && ["5", "6"].includes(dealerValue) && canDouble) return "double"
      if (handValue.value === 13 && ["5", "6"].includes(dealerValue) && canDouble) return "double"
      return "hit"
    }

    // Hard totals
    if (handValue.value >= 17) return "stand"
    if (handValue.value === 16) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return "stand"
      if (isDealer10 && trueCount >= 0) return "stand"
      return "hit"
    }
    if (handValue.value === 15) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return "stand"
      return "hit"
    }
    if (handValue.value === 14 || handValue.value === 13) {
      if (["2", "3", "4", "5", "6"].includes(dealerValue)) return "stand"
      return "hit"
    }
    if (handValue.value === 12) {
      if (["4", "5", "6"].includes(dealerValue)) return "stand"
      return "hit"
    }
    if (handValue.value === 11) {
      if (canDouble && dealerValue !== "A") return "double"
      if (canDouble && dealerValue === "A" && trueCount >= 1) return "double"
      return "hit"
    }
    if (handValue.value === 10) {
      if (canDouble && ["2", "3", "4", "5", "6", "7", "8", "9"].includes(dealerValue)) return "double"
      return "hit"
    }
    if (handValue.value === 9) {
      if (canDouble && ["3", "4", "5", "6"].includes(dealerValue)) return "double"
      return "hit"
    }

    return "hit"
  }

  const advanceToNextHand = () => {
    setMessage("✓ Perfect! All hands played correctly!")
    soundEffects.win()

    setTimeout(() => {
      setGameState("betting")
      setMessage("")
      setHandComplete([false])
      setCurrentHandIndex(0)
      setTimeout(() => {
        startNewHand()
      }, 100)
    }, 1500)
  }

  const resetGame = () => {
    const newDeck = createDeck()
    setDeck(newDeck)
    setPlayerHands([])
    setDealerHand([])
    setGameState("betting")
    setMessage("")
    setRunningCount(0)
    setDecksRemaining(numDecks)
    setCorrectStreak(0)
    setIncorrectCount(0)
    setActionHistory([])
    setShowExplanation(false)
    setExplanation("")
    setHandComplete([false])
    setCurrentHandIndex(0)
    setMissedHands([])
    setHandsUntilReview(0)
  }

  useEffect(() => {
    const newDeck = createDeck()
    setDeck(newDeck)
    setDecksRemaining(numDecks)
  }, [numDecks])

  const trueCount = getTrueCount()
  const currentHand = playerHands[currentHandIndex] || []
  const handValue = getHandValue(currentHand)
  const dealerUpCard = dealerHand[0]
  const correctAction = currentHand.length > 0 ? determineCorrectAction() : ""
  const isCurrentHandComplete = handComplete[currentHandIndex] || false

  // Hide correct answer hint in deviation only mode
  const shouldShowCorrectAnswer = showCorrectAnswer && !deviationOnlyMode

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-800 via-green-900 to-black p-4">
      <UIComponentCard className="max-w-6xl mx-auto bg-green-900/90 border-yellow-600/50">
        <CardHeader className="border-b border-yellow-600/30">
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl font-bold text-yellow-400">🎯 AP Blackjack Training Simulator</CardTitle>
            <div className="flex gap-4 items-center">
              <Badge variant="outline" className="text-lg px-4 py-2 bg-yellow-400/20 text-yellow-400 border-yellow-400">
                💰 ${playerMoney.toLocaleString()}
              </Badge>
              <Button
                onClick={resetGame}
                variant="outline"
                className="border-yellow-600 text-yellow-400 hover:bg-yellow-600/20 bg-transparent"
              >
                New Game
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          {/* Game Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-black/30 rounded-lg border border-yellow-600/30">
            <div className="space-y-2">
              <Label className="text-yellow-400 font-semibold">Number of Decks</Label>
              <RadioGroup
                value={numDecks.toString()}
                onValueChange={(value) => {
                  setNumDecks(Number.parseInt(value))
                  resetGame()
                }}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="2" id="deck-2" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="deck-2" className="text-white cursor-pointer">
                    2 Decks
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="6" id="deck-6" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="deck-6" className="text-white cursor-pointer">
                    6 Decks
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="8" id="deck-8" className="border-yellow-400 text-yellow-400" />
                  <Label htmlFor="deck-8" className="text-white cursor-pointer">
                    8 Decks
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="show-actions"
                checked={showActions}
                onCheckedChange={setShowActions}
                className="data-[state=checked]:bg-yellow-400"
              />
              <Label htmlFor="show-actions" className="text-white cursor-pointer">
                Show Action Buttons
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="deviation-mode"
                checked={deviationOnlyMode}
                onCheckedChange={setDeviationOnlyMode}
                className="data-[state=checked]:bg-purple-500"
              />
              <Label htmlFor="deviation-mode" className="text-white cursor-pointer">
                🎯 Deviation Only Mode
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="count-overlay"
                checked={showCountOverlay}
                onCheckedChange={setShowCountOverlay}
                className="data-[state=checked]:bg-green-500"
              />
              <Label htmlFor="count-overlay" className="text-white cursor-pointer">
                Show Count Overlay
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="show-correct-answer"
                checked={showCorrectAnswer}
                onCheckedChange={setShowCorrectAnswer}
                className="data-[state=checked]:bg-blue-500"
                disabled={deviationOnlyMode}
              />
              <Label htmlFor="show-correct-answer" className="text-white cursor-pointer">
                👁️ Show Correct Answer {deviationOnlyMode && "(Disabled in Deviation Mode)"}
              </Label>
            </div>
          </div>

          {/* Count Overlay - Fixed Position */}
          {showCountOverlay && gameState === "playing" && (
            <div className="fixed top-20 right-6 z-50 bg-black/80 backdrop-blur-sm border-2 border-yellow-500/50 rounded-lg p-4 shadow-2xl">
              <div className="space-y-2">
                <div className="text-center">
                  <div className="text-xs text-yellow-400 uppercase tracking-wide font-semibold">Running Count</div>
                  <div className="text-3xl font-bold text-white">
                    {runningCount > 0 ? "+" : ""}
                    {runningCount}
                  </div>
                </div>
                <div className="border-t border-yellow-500/30 pt-2">
                  <div className="text-xs text-green-400 uppercase tracking-wide font-semibold text-center">
                    True Count
                  </div>
                  <div
                    className={`text-3xl font-bold text-center ${
                      trueCount > 0 ? "text-green-400" : trueCount < 0 ? "text-red-400" : "text-white"
                    }`}
                  >
                    {trueCount > 0 ? "+" : ""}
                    {trueCount}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stats Display */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-black/40 p-4 rounded-lg border border-yellow-600/30 text-center">
              <div className="text-yellow-400 text-sm font-semibold mb-1">Running Count</div>
              <div className="text-2xl font-bold text-white">
                {runningCount > 0 ? "+" : ""}
                {runningCount}
              </div>
            </div>
            <div className="bg-black/40 p-4 rounded-lg border border-yellow-600/30 text-center">
              <div className="text-green-400 text-sm font-semibold mb-1">True Count</div>
              <div
                className={`text-2xl font-bold ${trueCount > 0 ? "text-green-400" : trueCount < 0 ? "text-red-400" : "text-white"}`}
              >
                {trueCount > 0 ? "+" : ""}
                {trueCount}
              </div>
            </div>
            <div className="bg-black/40 p-4 rounded-lg border border-yellow-600/30 text-center">
              <div className="text-blue-400 text-sm font-semibold mb-1">Decks Left</div>
              <div className="text-2xl font-bold text-white">{decksRemaining}</div>
            </div>
            <div className="bg-black/40 p-4 rounded-lg border border-yellow-600/30 text-center">
              <div className="text-purple-400 text-sm font-semibold mb-1">Correct Streak</div>
              <div className="text-2xl font-bold text-white">{correctStreak}</div>
            </div>
            <div className="bg-black/40 p-4 rounded-lg border border-yellow-600/30 text-center">
              <div className="text-orange-400 text-sm font-semibold mb-1">Review Queue</div>
              <div className="text-2xl font-bold text-white">{missedHands.length}</div>
            </div>
          </div>

          {/* Betting Screen */}
          {gameState === "betting" && (
            <div className="text-center space-y-6 py-8">
              <h3 className="text-2xl font-bold text-yellow-400">Place Your Bet</h3>
              <div className="flex justify-center gap-4 flex-wrap">
                {[25, 50, 100, 250, 500, 1000].map((amount) => (
                  <Button
                    key={amount}
                    onClick={() => placeBet(amount)}
                    disabled={amount > playerMoney}
                    className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold px-6 py-6 text-lg disabled:opacity-50"
                  >
                    ${amount}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Playing Screen */}
          {gameState === "playing" && (
            <div className="space-y-8">
              {/* Dealer Hand */}
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold text-yellow-400">Dealer's Hand</h3>
                <div className="flex justify-center gap-2">
                  {dealerHand.map((card, index) => (
                    <PlayingCard
                      key={index}
                      value={card.value}
                      suit={card.suit}
                      faceDown={card.value === "?"}
                      size="xl"
                    />
                  ))}
                </div>
                {dealerUpCard && (
                  <div className="text-white text-lg">
                    Showing: <span className="font-bold text-yellow-400">{dealerUpCard.value}</span>
                  </div>
                )}
              </div>

              {/* All Player Hands Display */}
              <div className="text-center space-y-6">
                <h3 className="text-xl font-bold text-yellow-400">
                  {playerHands.length > 1 ? `Your Hands (Playing Hand ${currentHandIndex + 1})` : "Your Hand"}
                </h3>

                <div className="flex justify-center gap-8 flex-wrap">
                  {playerHands.map((hand, index) => (
                    <div
                      key={index}
                      className={`space-y-2 p-4 rounded-lg border-2 ${
                        index === currentHandIndex
                          ? "border-yellow-400 bg-yellow-400/10"
                          : handComplete[index]
                            ? "border-green-600 bg-green-600/10 opacity-60"
                            : "border-gray-600 bg-gray-600/10 opacity-60"
                      }`}
                    >
                      <div className="text-sm font-semibold text-yellow-400">
                        Hand {index + 1} {handComplete[index] ? "✓" : index === currentHandIndex ? "◄ Current" : ""}
                      </div>
                      <div className="flex justify-center gap-2">
                        {hand.map((card, cardIndex) => (
                          <PlayingCard key={cardIndex} value={card.value} suit={card.suit} size="xl" />
                        ))}
                      </div>
                      <div className="text-white text-lg">
                        Total:{" "}
                        <span className="font-bold text-yellow-400">
                          {getHandValue(hand).soft ? "Soft " : ""}
                          {getHandValue(hand).value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Current Bet */}
              <div className="text-center">
                <ChipStack amount={currentBet} />
              </div>

              {/* Show Correct Answer (Optional - Hidden in Deviation Mode) */}
              {shouldShowCorrectAnswer && correctAction && !showExplanation && !isCurrentHandComplete && (
                <div className="text-center">
                  <Badge className="text-lg px-6 py-2 bg-blue-600 text-white border-blue-400">
                    💡 Correct Action: {correctAction.toUpperCase()}
                  </Badge>
                </div>
              )}

              {/* Message Display */}
              {message && (
                <div
                  className={`text-center text-xl font-bold p-4 rounded-lg ${
                    message.includes("❌")
                      ? "bg-red-900/50 text-red-200 border-2 border-red-500"
                      : message.includes("✓")
                        ? "bg-green-900/50 text-green-200 border-2 border-green-500"
                        : message.includes("🔄")
                          ? "bg-orange-900/50 text-orange-200 border-2 border-orange-500"
                          : "bg-blue-900/50 text-blue-200 border-2 border-blue-500"
                  }`}
                >
                  {message}
                </div>
              )}

              {/* Explanation Panel */}
              {showExplanation && (
                <div className="bg-black/60 border-2 border-red-500 rounded-lg p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-red-400 text-center">📚 BJA Strategy Explanation</h3>
                  <div className="text-white whitespace-pre-line text-left leading-relaxed">{explanation}</div>
                  <div className="text-center pt-4">
                    <Button
                      onClick={() => {
                        setShowExplanation(false)
                        setGameState("betting")
                        setHandComplete([false])
                        setCurrentHandIndex(0)
                        setTimeout(() => startNewHand(), 100)
                      }}
                      className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold px-8 py-3 text-lg"
                    >
                      Continue Training
                    </Button>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              {showActions && !showExplanation && !isCurrentHandComplete && (
                <div className="flex justify-center gap-4 flex-wrap">
                  <Button
                    onClick={() => handleAction("hit")}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 text-lg"
                  >
                    Hit
                  </Button>
                  <Button
                    onClick={() => handleAction("stand")}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 text-lg"
                  >
                    Stand
                  </Button>
                  {currentHand.length === 2 && (
                    <Button
                      onClick={() => handleAction("double")}
                      className="bg-yellow-600 hover:bg-yellow-700 text-black font-bold px-8 py-4 text-lg"
                    >
                      Double
                    </Button>
                  )}
                  {currentHand.length === 2 && currentHand[0].value === currentHand[1].value && (
                    <Button
                      onClick={() => handleAction("split")}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 text-lg"
                    >
                      Split
                    </Button>
                  )}
                  {currentHand.length === 2 && (
                    <Button
                      onClick={() => handleAction("surrender")}
                      className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-4 text-lg"
                    >
                      Surrender
                    </Button>
                  )}
                  {dealerUpCard && dealerUpCard.value === "A" && currentHand.length === 2 && (
                    <Button
                      onClick={() => handleAction("insurance")}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold px-8 py-4 text-lg"
                    >
                      Insurance
                    </Button>
                  )}
                </div>
              )}

              {/* Action History */}
              {actionHistory.length > 0 && (
                <div className="text-center text-sm text-gray-400">
                  Actions: {actionHistory.map((a) => a.toUpperCase()).join(" → ")}
                </div>
              )}
            </div>
          )}
        </CardContent>
      </UIComponentCard>
    </div>
  )
}
