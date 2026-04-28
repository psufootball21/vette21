export type Suit = "hearts" | "diamonds" | "clubs" | "spades"
export type Rank = "A" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K"

export interface Card {
  suit: Suit
  rank: Rank
  id: string
}

export interface Hand {
  cards: Card[]
  bet: number
  isDoubled: boolean
  isStood: boolean
  isBusted: boolean
  isBlackjack: boolean
}

export const SUITS: Suit[] = ["hearts", "diamonds", "clubs", "spades"]
export const RANKS: Rank[] = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]

export function createDeck(numDecks = 6): Card[] {
  const deck: Card[] = []
  for (let d = 0; d < numDecks; d++) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        deck.push({ suit, rank, id: `${d}-${suit}-${rank}-${Math.random()}` })
      }
    }
  }
  return shuffle(deck)
}

export function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function cardValue(rank: Rank): number {
  if (rank === "A") return 11
  if (rank === "K" || rank === "Q" || rank === "J") return 10
  return Number.parseInt(rank, 10)
}

export function handValue(cards: Card[]): { total: number; soft: boolean } {
  let total = 0
  let aces = 0
  for (const card of cards) {
    total += cardValue(card.rank)
    if (card.rank === "A") aces++
  }
  let soft = aces > 0 && total <= 21
  while (total > 21 && aces > 0) {
    total -= 10
    aces--
  }
  soft = aces > 0 && total <= 21
  return { total, soft }
}

export function isBlackjack(cards: Card[]): boolean {
  return cards.length === 2 && handValue(cards).total === 21
}

export function canSplit(cards: Card[]): boolean {
  return cards.length === 2 && cardValue(cards[0].rank) === cardValue(cards[1].rank)
}

export function suitSymbol(suit: Suit): string {
  switch (suit) {
    case "hearts":
      return "♥"
    case "diamonds":
      return "♦"
    case "clubs":
      return "♣"
    case "spades":
      return "♠"
  }
}

export function isRedSuit(suit: Suit): boolean {
  return suit === "hearts" || suit === "diamonds"
}
