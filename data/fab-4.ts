// Fab 4 Surrenders - Hi-Lo True Count Thresholds
// The 4 most important late surrender decisions for card counters

export interface Fab4Rule {
  action: "surrender"
  trueCount: number
  description: string
}

export const fab4: Record<string, Fab4Rule> = {
  // 1. 16 vs 10: Surrender at TC 0
  "16vs10": {
    action: "surrender",
    trueCount: 0,
    description: "Surrender 16 vs 10 at TC 0 or higher",
  },

  // 2. 15 vs 10: Surrender at TC 0
  "15vs10": {
    action: "surrender",
    trueCount: 0,
    description: "Surrender 15 vs 10 at TC 0 or higher",
  },

  // 3. 15 vs 9: Surrender at TC +2
  "15vs9": {
    action: "surrender",
    trueCount: 2,
    description: "Surrender 15 vs 9 at TC +2 or higher",
  },

  // 4. 15 vs A: Surrender at TC +1
  "15vsA": {
    action: "surrender",
    trueCount: 1,
    description: "Surrender 15 vs Ace at TC +1 or higher",
  },

  // Additional: 14 vs 10 at TC +3 (sometimes included)
  "14vs10": {
    action: "surrender",
    trueCount: 3,
    description: "Surrender 14 vs 10 at TC +3 or higher",
  },

  // 16 vs 9: Surrender at TC +2
  "16vs9": {
    action: "surrender",
    trueCount: 2,
    description: "Surrender 16 vs 9 at TC +2 or higher",
  },

  // 16 vs A: Surrender at TC -1 (or higher)
  "16vsA": {
    action: "surrender",
    trueCount: -1,
    description: "Surrender 16 vs Ace at TC -1 or higher",
  },
}

// Helper function to check if surrender deviation applies
export function shouldSurrender(
  playerTotal: number,
  dealerCard: string,
  trueCount: number,
  surrenderAllowed: boolean,
): { shouldSurrender: boolean; description?: string } {
  if (!surrenderAllowed) {
    return { shouldSurrender: false }
  }

  const dealerValue = dealerCard === "A" ? "A" : dealerCard
  const key = `${playerTotal}vs${dealerValue}`
  const surrenderRule = fab4[key]

  if (!surrenderRule) {
    return { shouldSurrender: false }
  }

  if (trueCount >= surrenderRule.trueCount) {
    return {
      shouldSurrender: true,
      description: surrenderRule.description,
    }
  }

  return { shouldSurrender: false }
}
