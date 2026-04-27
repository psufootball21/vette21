export type FlashcardCategory = "basic-strategy" | "illustrious-18" | "fab-4"

export type FlashcardAction = "Hit" | "Stand" | "Double" | "Split" | "Surrender" | "Insurance"

export interface FlashcardScenario {
  id: string
  category: FlashcardCategory
  playerHand: string
  dealerCard: string
  trueCount?: number
  correctAction: FlashcardAction
  explanation: string
  handType?: "hard" | "soft" | "pair"
}

export interface FlashcardStats {
  attempts: number
  correct: number
  repeatCount: number
  lastAttempt?: Date
}

export interface FlashcardProgress {
  stats: Record<string, FlashcardStats>
  settings: {
    includeBasicStrategy: boolean
    includeIllustrious18: boolean
    includeFab4: boolean
    dealerHitsSoft17: boolean
    surrenderAllowed: boolean
  }
}
