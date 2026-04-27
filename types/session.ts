export interface Session {
  id: string
  date: Date
  startTime: Date
  endTime?: Date
  duration: number
  handsPlayed: number
  profit: number
  startingBankroll: number
  endingBankroll: number
  biggestWin: number
  biggestLoss: number
  casino: string
  gameRules: any
  notes?: string
}

export interface SessionStats {
  totalSessions: number
  totalProfit: number
  totalHands: number
  totalHours: number
  averageProfit: number
  winRate: number
  hourlyRate: number
  largestWin: number
  largestLoss: number
  currentStreak: number
  bestStreak: number
  worstStreak: number
}
