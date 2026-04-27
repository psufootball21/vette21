// Illustrious 18 Deviations - Hi-Lo True Count Thresholds
// Based on Don Schlesinger's Blackjack Attack and industry standards

export interface DeviationRule {
  action: "stand" | "hit" | "double" | "split" | "insurance"
  trueCount: number
  description: string
}

export const illustrious18: Record<string, DeviationRule> = {
  // 1. Insurance at +3
  insurancevsA: {
    action: "insurance",
    trueCount: 3,
    description: "Take insurance when TC +3 or higher",
  },

  // 2. 16 vs 10: Stand at 0
  "16vs10": {
    action: "stand",
    trueCount: 0,
    description: "Stand on 16 vs 10 at TC 0 or higher (basic strategy says hit)",
  },

  // 3. 15 vs 10: Stand at +4
  "15vs10": {
    action: "stand",
    trueCount: 4,
    description: "Stand on 15 vs 10 at TC +4 or higher",
  },

  // 4. 10-10 vs 5: Split at +5
  "10-10vs5": {
    action: "split",
    trueCount: 5,
    description: "Split 10s vs dealer 5 at TC +5 or higher",
  },

  // 5. 10-10 vs 6: Split at +4
  "10-10vs6": {
    action: "split",
    trueCount: 4,
    description: "Split 10s vs dealer 6 at TC +4 or higher",
  },

  // 6. 10 vs 10: Double at +4
  "10vs10": {
    action: "double",
    trueCount: 4,
    description: "Double hard 10 vs dealer 10 at TC +4 or higher",
  },

  // 7. 12 vs 3: Stand at +2
  "12vs3": {
    action: "stand",
    trueCount: 2,
    description: "Stand on 12 vs 3 at TC +2 or higher",
  },

  // 8. 12 vs 2: Stand at +3
  "12vs2": {
    action: "stand",
    trueCount: 3,
    description: "Stand on 12 vs 2 at TC +3 or higher",
  },

  // 9. 11 vs A: Double at +1
  "11vsA": {
    action: "double",
    trueCount: 1,
    description: "Double 11 vs Ace at TC +1 or higher",
  },

  // 10. 9 vs 2: Double at +1
  "9vs2": {
    action: "double",
    trueCount: 1,
    description: "Double 9 vs 2 at TC +1 or higher",
  },

  // 11. 10 vs A: Double at +4
  "10vsA": {
    action: "double",
    trueCount: 4,
    description: "Double 10 vs Ace at TC +4 or higher",
  },

  // 12. 9 vs 7: Double at +3
  "9vs7": {
    action: "double",
    trueCount: 3,
    description: "Double 9 vs 7 at TC +3 or higher",
  },

  // 13. 16 vs 9: Stand at +5
  "16vs9": {
    action: "stand",
    trueCount: 5,
    description: "Stand on 16 vs 9 at TC +5 or higher",
  },

  // 14. 13 vs 2: Hit at -1
  "13vs2": {
    action: "hit",
    trueCount: -1,
    description: "Hit 13 vs 2 at TC -1 or lower",
  },

  // 15. 12 vs 4: Stand at 0
  "12vs4": {
    action: "stand",
    trueCount: 0,
    description: "Stand on 12 vs 4 at TC 0 or higher",
  },

  // 16. 12 vs 5: Hit at -2
  "12vs5": {
    action: "hit",
    trueCount: -2,
    description: "Hit 12 vs 5 at TC -2 or lower",
  },

  // 17. 12 vs 6: Hit at -1
  "12vs6": {
    action: "hit",
    trueCount: -1,
    description: "Hit 12 vs 6 at TC -1 or lower",
  },

  // 18. 13 vs 3: Hit at -2
  "13vs3": {
    action: "hit",
    trueCount: -2,
    description: "Hit 13 vs 3 at TC -2 or lower",
  },
}

// Helper function to check if a deviation applies
export function shouldDeviate(
  playerTotal: number,
  dealerCard: string,
  trueCount: number,
  isPair = false,
): { shouldDeviate: boolean; action?: string; description?: string } {
  const dealerValue = dealerCard === "A" ? "A" : dealerCard

  // Check for pair deviations (10-10 splits)
  if (isPair && playerTotal === 20) {
    const pairKey = `10-10vs${dealerValue}`
    const deviation = illustrious18[pairKey]
    if (deviation && trueCount >= deviation.trueCount) {
      return {
        shouldDeviate: true,
        action: deviation.action,
        description: deviation.description,
      }
    }
  }

  // Check for insurance
  if (dealerCard === "A") {
    const insuranceDeviation = illustrious18.insurancevsA
    if (trueCount >= insuranceDeviation.trueCount) {
      return {
        shouldDeviate: true,
        action: insuranceDeviation.action,
        description: insuranceDeviation.description,
      }
    }
  }

  // Check regular deviations
  const key = `${playerTotal}vs${dealerValue}`
  const deviation = illustrious18[key]

  if (!deviation) {
    return { shouldDeviate: false }
  }

  // For "hit" deviations, check if TC is at or below threshold
  if (deviation.action === "hit") {
    if (trueCount <= deviation.trueCount) {
      return {
        shouldDeviate: true,
        action: deviation.action,
        description: deviation.description,
      }
    }
  } else {
    // For other deviations, check if TC is at or above threshold
    if (trueCount >= deviation.trueCount) {
      return {
        shouldDeviate: true,
        action: deviation.action,
        description: deviation.description,
      }
    }
  }

  return { shouldDeviate: false }
}
