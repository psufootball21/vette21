"use client"

import { type Card, suitSymbol, isRedSuit } from "@/lib/blackjack"
import { cn } from "@/lib/utils"

interface PlayingCardProps {
  card?: Card
  hidden?: boolean
  className?: string
}

export function PlayingCard({ card, hidden, className }: PlayingCardProps) {
  if (hidden || !card) {
    return (
      <div
        className={cn(
          "h-32 w-24 rounded-lg border-2 border-slate-700 bg-gradient-to-br from-rose-900 to-rose-950 shadow-lg",
          "flex items-center justify-center",
          className,
        )}
        aria-label="Face down card"
      >
        <div className="h-24 w-16 rounded border border-rose-700/60 bg-[repeating-linear-gradient(45deg,transparent,transparent_4px,rgba(255,255,255,0.08)_4px,rgba(255,255,255,0.08)_8px)]" />
      </div>
    )
  }

  const red = isRedSuit(card.suit)
  const symbol = suitSymbol(card.suit)

  return (
    <div
      className={cn(
        "h-32 w-24 rounded-lg border border-slate-300 bg-white shadow-lg",
        "flex flex-col justify-between p-2",
        "font-serif",
        className,
      )}
      aria-label={`${card.rank} of ${card.suit}`}
    >
      <div className={cn("flex flex-col items-start leading-none", red ? "text-red-600" : "text-slate-900")}>
        <span className="text-xl font-bold">{card.rank}</span>
        <span className="text-lg">{symbol}</span>
      </div>
      <div className={cn("text-center text-3xl", red ? "text-red-600" : "text-slate-900")}>{symbol}</div>
      <div
        className={cn(
          "flex flex-col items-end leading-none rotate-180",
          red ? "text-red-600" : "text-slate-900",
        )}
      >
        <span className="text-xl font-bold">{card.rank}</span>
        <span className="text-lg">{symbol}</span>
      </div>
    </div>
  )
}
