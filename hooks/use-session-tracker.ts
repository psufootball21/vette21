"use client"

import { useState, useEffect } from "react"
import type { Session, SessionStats } from "@/types/session"
import { useLocalStorage } from "./use-local-storage"

export function useSessionTracker() {
  const [sessions, setSessions] = useLocalStorage<Session[]>("blackjack-sessions", [])
  const [currentSession, setCurrentSession] = useState<Session | null>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined

    if (currentSession) {
      interval = setInterval(() => {
        setCurrentSession((prev) => {
          if (!prev) return null
          const now = new Date()
          const duration = Math.floor((now.getTime() - prev.startTime.getTime()) / 1000)
          return { ...prev, duration }
        })
      }, 1000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [currentSession])

  const startSession = (startingBankroll: number, casino = "Practice", gameRules = {}) => {
    const newSession: Session = {
      id: Date.now().toString(),
      date: new Date(),
      startTime: new Date(),
      duration: 0,
      handsPlayed: 0,
      profit: 0,
      startingBankroll,
      endingBankroll: startingBankroll,
      biggestWin: 0,
      biggestLoss: 0,
      casino,
      gameRules,
    }
    setCurrentSession(newSession)
    return newSession
  }

  const endSession = (endingBankroll: number, notes?: string) => {
    if (!currentSession) return null

    const endTime = new Date()
    const duration = Math.floor((endTime.getTime() - currentSession.startTime.getTime()) / 1000)
    const profit = endingBankroll - currentSession.startingBankroll

    const completedSession: Session = {
      ...currentSession,
      endTime,
      duration,
      endingBankroll,
      profit,
      notes,
    }

    setSessions([...sessions, completedSession])
    setCurrentSession(null)
    return completedSession
  }

  const updateSession = (handsPlayed: number, profitChange: number) => {
    if (currentSession) {
      const updatedSession = {
        ...currentSession,
        handsPlayed: currentSession.handsPlayed + handsPlayed,
        profit: currentSession.profit + profitChange,
        biggestWin: Math.max(currentSession.biggestWin, profitChange),
        biggestLoss: Math.min(currentSession.biggestLoss, profitChange),
      }
      setCurrentSession(updatedSession)
    }
  }

  const deleteSession = (id: string) => {
    setSessions(sessions.filter((s) => s.id !== id))
  }

  const calculateStats = (): SessionStats => {
    if (sessions.length === 0) {
      return {
        totalSessions: 0,
        totalProfit: 0,
        totalHands: 0,
        totalHours: 0,
        averageProfit: 0,
        winRate: 0,
        hourlyRate: 0,
        largestWin: 0,
        largestLoss: 0,
        currentStreak: 0,
        bestStreak: 0,
        worstStreak: 0,
      }
    }

    const totalProfit = sessions.reduce((sum, s) => sum + s.profit, 0)
    const totalHands = sessions.reduce((sum, s) => sum + s.handsPlayed, 0)
    const totalSeconds = sessions.reduce((sum, s) => sum + s.duration, 0)
    const totalHours = totalSeconds / 3600

    const wins = sessions.filter((s) => s.profit > 0).length
    const winRate = (wins / sessions.length) * 100

    const profits = sessions.map((s) => s.profit)
    const largestWin = Math.max(...profits, 0)
    const largestLoss = Math.min(...profits, 0)

    let currentStreak = 0
    let bestStreak = 0
    let worstStreak = 0
    let tempStreak = 0

    for (let i = sessions.length - 1; i >= 0; i--) {
      if (sessions[i].profit > 0) {
        tempStreak++
        if (i === sessions.length - 1) currentStreak = tempStreak
      } else {
        if (tempStreak > bestStreak) bestStreak = tempStreak
        tempStreak = 0
      }
    }
    if (tempStreak > bestStreak) bestStreak = tempStreak

    tempStreak = 0
    for (let i = sessions.length - 1; i >= 0; i--) {
      if (sessions[i].profit < 0) {
        tempStreak--
        if (i === sessions.length - 1) currentStreak = tempStreak
      } else {
        if (tempStreak < worstStreak) worstStreak = tempStreak
        tempStreak = 0
      }
    }
    if (tempStreak < worstStreak) worstStreak = tempStreak

    return {
      totalSessions: sessions.length,
      totalProfit,
      totalHands,
      totalHours: Number.parseFloat(totalHours.toFixed(2)),
      averageProfit: totalProfit / sessions.length,
      winRate,
      hourlyRate: totalHours > 0 ? totalProfit / totalHours : 0,
      largestWin,
      largestLoss,
      currentStreak,
      bestStreak,
      worstStreak,
    }
  }

  return {
    sessions,
    currentSession,
    startSession,
    endSession,
    updateSession: updateSession,
    deleteSession,
    calculateStats,
  }
}
