export interface SharedSession {
  id: string
  username: string
  date: string
  handsPlayed: number
  accuracy: number
  totalProfit: number
  gameRules: {
    numDecks: number
    dealerHitsSoft17: boolean
    lateSurrenderAllowed: boolean
    blackjackPays: string
  }
  likes: number
  comments: Comment[]
}

export interface Comment {
  id: string
  username: string
  content: string
  timestamp: string
}

export interface ForumPost {
  id: string
  username: string
  title: string
  content: string
  category: "strategy" | "casino-reviews" | "card-counting" | "bankroll" | "general"
  tags: string[]
  likes: number
  comments: Comment[]
  timestamp: string
}

export interface UserProfile {
  username: string
  joinDate: string
  totalPosts: number
  totalSharedSessions: number
}
