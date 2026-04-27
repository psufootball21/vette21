// Real-Time Intelligence Types

export interface DealerProfile {
  id: string
  name: string
  casino: string
  tableNumber: string
  shift: 'day' | 'swing' | 'graveyard'
  penetration: number // 0-100%
  speed: 'slow' | 'medium' | 'fast'
  friendliness: 1 | 2 | 3 | 4 | 5
  heatLevel: 1 | 2 | 3 | 4 | 5
  shuffleType: 'hand' | 'csm' | 'auto'
  notes: string
  lastUpdated: string
}

export interface TableCondition {
  id: string
  casino: string
  tableNumber: string
  minBet: number
  maxBet: number
  decks: 2 | 4 | 6 | 8
  rules: {
    h17: boolean
    das: boolean
    surrender: boolean
    rsa: boolean
    bj_payout: '3:2' | '6:5'
  }
  penetration: number
  crowdLevel: 'empty' | 'light' | 'moderate' | 'heavy' | 'full'
  heatLevel: 1 | 2 | 3 | 4 | 5
  currentDealer: string
  isActive: boolean
  lastUpdated: string
}

export interface HeatAlert {
  id: string
  timestamp: string
  casino: string
  tableNumber: string
  type: 'pit_boss' | 'surveillance' | 'backoff' | 'shuffle_up' | 'bet_spread_warning' | 'id_request'
  severity: 'low' | 'medium' | 'high' | 'critical'
  description: string
  reportedBy: string
}

export interface GameUpdate {
  id: string
  timestamp: string
  type: 'new_table' | 'rule_change' | 'promotion' | 'closure' | 'dealer_change' | 'conditions'
  casino: string
  tableNumber?: string
  title: string
  description: string
  impact: 'positive' | 'neutral' | 'negative'
}

export interface SurveillanceInfo {
  id: string
  casino: string
  cameraPositions: string[]
  knownCountermeasures: string[]
  backoffHistory: number
  idPolicy: 'never' | 'sometimes' | 'always'
  heatTolerance: 'low' | 'medium' | 'high'
  notes: string
}

export interface CasinoIntelligence {
  casinoId: string
  name: string
  location: string
  overallHeat: 1 | 2 | 3 | 4 | 5
  bestTables: string[]
  worstTables: string[]
  bestShifts: string[]
  knownPitBosses: string[]
  recentBackoffs: number
  lastVisit: string
  notes: string
}
