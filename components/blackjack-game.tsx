"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  type Card as PlayingCardType,
  type Hand,
  createDeck,
  handValue,
  isBlackjack,
  canSplit,
} from "@/lib/blackjack"
import { PlayingCard } from "@/components/playing-card"
import { cn } from "@/lib/utils"

type Phase = "betting" | "player" | "dealer" | "payout"

const CHIP_VALUES = [5, 25, 100, 500]
const STARTING_BANKROLL = 1000
const MIN_DECK_SIZE = 20

export function BlackjackGame() {
  const [deck, setDeck] = useState<PlayingCardType[]>(() => createDeck(6))
  const [bankroll, setBankroll] = useState(STARTING_BANKROLL)
  const [currentBet, setCurrentBet] = useState(0)
  const [hands, setHands] = useState<Hand[]>([])
  const [activeHandIndex, setActiveHandIndex] = useState(0)
  const [dealerHand, setDealerHand] = useState<PlayingCardType[]>([])
  const [phase, setPhase] = useState<Phase>("betting")
  const [message, setMessage] = useState("Place your bet to begin")
  const [stats, setStats] = useState({ wins: 0, losses: 0, pushes: 0, blackjacks: 0 })

  const drawCard = useCallback(
    (currentDeck: PlayingCardType[]): [PlayingCardType, PlayingCardType[]] => {
      let workingDeck = currentDeck
      if (workingDeck.length < MIN_DECK_SIZE) {
        workingDeck = createDeck(6)
      }
      const [card, ...rest] = workingDeck
      return [card, rest]
    },
    [],
  )

  const placeChip = (value: number) => {
    if (phase !== "betting") return
    if (value > bankroll) return
    setCurrentBet((b) => b + value)
    setBankroll((b) => b - value)
  }

  const clearBet = () => {
    if (phase !== "betting") return
    setBankroll((b) => b + currentBet)
    setCurrentBet(0)
  }

  const deal = () => {
    if (phase !== "betting" || currentBet <= 0) return

    let workingDeck = deck
    const playerCards: PlayingCardType[] = []
    const dealer: PlayingCardType[] = []

    for (let i = 0; i < 2; i++) {
      const [pc, d1] = drawCard(workingDeck)
      playerCards.push(pc)
      workingDeck = d1
      const [dc, d2] = drawCard(workingDeck)
      dealer.push(dc)
      workingDeck = d2
    }

    const playerHand: Hand = {
      cards: playerCards,
      bet: currentBet,
      isDoubled: false,
      isStood: false,
      isBusted: false,
      isBlackjack: isBlackjack(playerCards),
    }

    setDeck(workingDeck)
    setHands([playerHand])
    setDealerHand(dealer)
    setActiveHandIndex(0)

    const dealerBJ = isBlackjack(dealer)
    if (playerHand.isBlackjack || dealerBJ) {
      setPhase("dealer")
      setMessage(playerHand.isBlackjack ? "Blackjack!" : "Dealer checks...")
    } else {
      setPhase("player")
      setMessage("Your move")
    }
  }

  const hit = () => {
    if (phase !== "player") return
    const [card, newDeck] = drawCard(deck)
    setDeck(newDeck)
    setHands((prev) => {
      const updated = [...prev]
      const hand = { ...updated[activeHandIndex] }
      hand.cards = [...hand.cards, card]
      const { total } = handValue(hand.cards)
      if (total > 21) {
        hand.isBusted = true
        hand.isStood = true
      } else if (total === 21) {
        hand.isStood = true
      }
      updated[activeHandIndex] = hand
      return updated
    })
  }

  const stand = () => {
    if (phase !== "player") return
    setHands((prev) => {
      const updated = [...prev]
      updated[activeHandIndex] = { ...updated[activeHandIndex], isStood: true }
      return updated
    })
  }

  const doubleDown = () => {
    if (phase !== "player") return
    const hand = hands[activeHandIndex]
    if (hand.cards.length !== 2 || bankroll < hand.bet) return
    setBankroll((b) => b - hand.bet)
    const [card, newDeck] = drawCard(deck)
    setDeck(newDeck)
    setHands((prev) => {
      const updated = [...prev]
      const h = { ...updated[activeHandIndex] }
      h.cards = [...h.cards, card]
      h.bet *= 2
      h.isDoubled = true
      h.isStood = true
      const { total } = handValue(h.cards)
      if (total > 21) h.isBusted = true
      updated[activeHandIndex] = h
      return updated
    })
  }

  const split = () => {
    if (phase !== "player") return
    const hand = hands[activeHandIndex]
    if (!canSplit(hand.cards) || bankroll < hand.bet) return
    setBankroll((b) => b - hand.bet)
    let workingDeck = deck
    const [c1, d1] = drawCard(workingDeck)
    workingDeck = d1
    const [c2, d2] = drawCard(workingDeck)
    workingDeck = d2
    setDeck(workingDeck)
    setHands((prev) => {
      const updated = [...prev]
      const handA: Hand = {
        cards: [hand.cards[0], c1],
        bet: hand.bet,
        isDoubled: false,
        isStood: false,
        isBusted: false,
        isBlackjack: false,
      }
      const handB: Hand = {
        cards: [hand.cards[1], c2],
        bet: hand.bet,
        isDoubled: false,
        isStood: false,
        isBusted: false,
        isBlackjack: false,
      }
      updated.splice(activeHandIndex, 1, handA, handB)
      return updated
    })
  }

  // Advance to next hand or dealer phase
  useEffect(() => {
    if (phase !== "player") return
    const hand = hands[activeHandIndex]
    if (!hand) return
    if (hand.isStood || hand.isBusted) {
      if (activeHandIndex < hands.length - 1) {
        setActiveHandIndex((i) => i + 1)
      } else {
        setPhase("dealer")
      }
    }
  }, [hands, activeHandIndex, phase])

  // Dealer plays
  useEffect(() => {
    if (phase !== "dealer") return

    const allBusted = hands.every((h) => h.isBusted)
    const playerHasBJ = hands.length === 1 && hands[0].isBlackjack

    if (allBusted && !playerHasBJ) {
      setPhase("payout")
      return
    }

    let workingDeck = deck
    let workingDealer = [...dealerHand]
    const interval = setInterval(() => {
      const { total, soft } = handValue(workingDealer)
      if (total < 17 || (total === 17 && soft)) {
        const [card, newDeck] = drawCard(workingDeck)
        workingDealer = [...workingDealer, card]
        workingDeck = newDeck
        setDealerHand([...workingDealer])
        setDeck(workingDeck)
      } else {
        clearInterval(interval)
        setPhase("payout")
      }
    }, 600)

    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // Settle bets
  useEffect(() => {
    if (phase !== "payout") return
    const dealerTotal = handValue(dealerHand).total
    const dealerBJ = isBlackjack(dealerHand)
    let payout = 0
    let wins = 0
    let losses = 0
    let pushes = 0
    let bjs = 0
    const messages: string[] = []

    hands.forEach((hand, idx) => {
      const playerTotal = handValue(hand.cards).total
      const label = hands.length > 1 ? `Hand ${idx + 1}: ` : ""
      if (hand.isBlackjack && !dealerBJ) {
        payout += hand.bet + hand.bet * 1.5
        bjs++
        wins++
        messages.push(`${label}Blackjack pays 3:2`)
      } else if (hand.isBlackjack && dealerBJ) {
        payout += hand.bet
        pushes++
        messages.push(`${label}Push - both blackjack`)
      } else if (hand.isBusted) {
        losses++
        messages.push(`${label}Bust`)
      } else if (dealerTotal > 21) {
        payout += hand.bet * 2
        wins++
        messages.push(`${label}Dealer busts - you win`)
      } else if (playerTotal > dealerTotal) {
        payout += hand.bet * 2
        wins++
        messages.push(`${label}You win`)
      } else if (playerTotal < dealerTotal) {
        losses++
        messages.push(`${label}Dealer wins`)
      } else {
        payout += hand.bet
        pushes++
        messages.push(`${label}Push`)
      }
    })

    setBankroll((b) => b + payout)
    setStats((s) => ({
      wins: s.wins + wins,
      losses: s.losses + losses,
      pushes: s.pushes + pushes,
      blackjacks: s.blackjacks + bjs,
    }))
    setMessage(messages.join(" • "))
  }, [phase, dealerHand, hands])

  const newHand = () => {
    setHands([])
    setDealerHand([])
    setCurrentBet(0)
    setActiveHandIndex(0)
    setPhase("betting")
    setMessage("Place your bet to begin")
  }

  const resetGame = () => {
    setDeck(createDeck(6))
    setBankroll(STARTING_BANKROLL)
    setStats({ wins: 0, losses: 0, pushes: 0, blackjacks: 0 })
    newHand()
  }

  const activeHand = hands[activeHandIndex]
  const showDealerHole = phase === "dealer" || phase === "payout"
  const dealerDisplayValue = useMemo(() => {
    if (!dealerHand.length) return 0
    if (!showDealerHole) {
      return handValue([dealerHand[0]]).total
    }
    return handValue(dealerHand).total
  }, [dealerHand, showDealerHole])

  const canDouble = activeHand && activeHand.cards.length === 2 && bankroll >= activeHand.bet
  const canSplitHand = activeHand && canSplit(activeHand.cards) && bankroll >= activeHand.bet

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-amber-100 md:text-4xl">Blackjack</h1>
            <p className="text-sm text-emerald-200/80">Dealer stands on all 17 • Blackjack pays 3:2</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-amber-500/40 bg-emerald-950/60 px-4 py-2 text-right">
              <div className="text-xs uppercase tracking-wider text-emerald-200/70">Bankroll</div>
              <div className="font-mono text-2xl font-bold text-amber-100">${bankroll}</div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={resetGame}
              className="border-amber-500/40 bg-transparent text-amber-100 hover:bg-amber-500/10 hover:text-amber-50"
            >
              Reset
            </Button>
          </div>
        </div>

        {/* Table */}
        <Card className="border-amber-700/40 bg-emerald-800/40 shadow-2xl backdrop-blur">
          <CardContent className="space-y-8 p-6 md:p-10">
            {/* Dealer */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold uppercase tracking-wider text-emerald-100">Dealer</span>
                {dealerHand.length > 0 && (
                  <Badge variant="secondary" className="bg-emerald-950/60 text-amber-100">
                    {dealerDisplayValue}
                    {!showDealerHole && dealerHand.length > 1 ? " + ?" : ""}
                  </Badge>
                )}
              </div>
              <div className="flex min-h-32 flex-wrap gap-2">
                {dealerHand.map((card, i) => (
                  <PlayingCard key={card.id} card={card} hidden={i === 1 && !showDealerHole} />
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="rounded-lg border border-amber-500/30 bg-emerald-950/50 px-4 py-3 text-center">
              <p className="font-serif text-lg text-amber-100">{message}</p>
            </div>

            {/* Player */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold uppercase tracking-wider text-emerald-100">Player</span>
                {currentBet > 0 && phase === "betting" && (
                  <Badge variant="secondary" className="bg-amber-500/20 text-amber-100">
                    Bet: ${currentBet}
                  </Badge>
                )}
              </div>

              {hands.length === 0 ? (
                <div className="flex min-h-32 items-center justify-center rounded-lg border-2 border-dashed border-emerald-700/50 text-emerald-300/60">
                  Place a bet and deal to start
                </div>
              ) : (
                <div className="flex flex-wrap gap-6">
                  {hands.map((hand, idx) => {
                    const isActive = idx === activeHandIndex && phase === "player"
                    const total = handValue(hand.cards).total
                    return (
                      <div
                        key={idx}
                        className={cn(
                          "space-y-2 rounded-lg p-3 transition-all",
                          isActive
                            ? "bg-amber-500/10 ring-2 ring-amber-400"
                            : "bg-transparent",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="bg-emerald-950/60 text-amber-100">
                            {total}
                          </Badge>
                          <Badge variant="outline" className="border-amber-500/40 text-amber-100">
                            ${hand.bet}
                          </Badge>
                          {hand.isBlackjack && (
                            <Badge className="bg-amber-500 text-emerald-950">BLACKJACK</Badge>
                          )}
                          {hand.isBusted && <Badge variant="destructive">BUST</Badge>}
                          {hand.isDoubled && (
                            <Badge variant="outline" className="border-amber-500/40 text-amber-100">
                              DOUBLED
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {hand.cards.map((card) => (
                            <PlayingCard key={card.id} card={card} />
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="space-y-4 border-t border-emerald-700/50 pt-6">
              {phase === "betting" && (
                <div className="space-y-3">
                  <div className="text-center text-sm uppercase tracking-wider text-emerald-200/70">
                    Select chips
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {CHIP_VALUES.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => placeChip(v)}
                        disabled={v > bankroll}
                        className={cn(
                          "h-16 w-16 rounded-full border-4 border-dashed font-bold shadow-lg transition-transform hover:scale-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100",
                          v === 5 && "border-white bg-red-600 text-white",
                          v === 25 && "border-white bg-emerald-600 text-white",
                          v === 100 && "border-white bg-slate-900 text-white",
                          v === 500 && "border-white bg-amber-500 text-emerald-950",
                        )}
                        aria-label={`Bet $${v}`}
                      >
                        ${v}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      onClick={clearBet}
                      variant="outline"
                      disabled={currentBet === 0}
                      className="border-emerald-600 bg-transparent text-emerald-100 hover:bg-emerald-900 hover:text-amber-100"
                    >
                      Clear
                    </Button>
                    <Button
                      onClick={deal}
                      disabled={currentBet === 0}
                      className="bg-amber-500 text-emerald-950 hover:bg-amber-400"
                    >
                      Deal
                    </Button>
                  </div>
                </div>
              )}

              {phase === "player" && activeHand && (
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button
                    onClick={hit}
                    className="bg-emerald-600 text-white hover:bg-emerald-500"
                  >
                    Hit
                  </Button>
                  <Button
                    onClick={stand}
                    className="bg-slate-700 text-white hover:bg-slate-600"
                  >
                    Stand
                  </Button>
                  <Button
                    onClick={doubleDown}
                    disabled={!canDouble}
                    className="bg-amber-500 text-emerald-950 hover:bg-amber-400 disabled:opacity-40"
                  >
                    Double
                  </Button>
                  <Button
                    onClick={split}
                    disabled={!canSplitHand}
                    className="bg-rose-600 text-white hover:bg-rose-500 disabled:opacity-40"
                  >
                    Split
                  </Button>
                </div>
              )}

              {phase === "payout" && (
                <div className="flex items-center justify-center">
                  <Button
                    onClick={newHand}
                    disabled={bankroll === 0}
                    className="bg-amber-500 text-emerald-950 hover:bg-amber-400"
                  >
                    {bankroll === 0 ? "Out of money - reset" : "New Hand"}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Wins" value={stats.wins} />
          <StatCard label="Losses" value={stats.losses} />
          <StatCard label="Pushes" value={stats.pushes} />
          <StatCard label="Blackjacks" value={stats.blackjacks} />
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-amber-500/30 bg-emerald-900/40 px-4 py-3 text-center">
      <div className="text-xs uppercase tracking-wider text-emerald-200/70">{label}</div>
      <div className="font-mono text-2xl font-bold text-amber-100">{value}</div>
    </div>
  )
}
