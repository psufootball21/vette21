"use client"

import { useState, useEffect } from "react"

export interface TrainingSnapshot {
  id: string
  date: string
  label: string
  stats: {
    totalHands: number
    correctDecisions: number
    accuracy: number
    basicStrategyAccuracy: number
    deviationAccuracy: number
    countingAccuracy: number
    sessionsCompleted: number
    hoursTraining: number
    streakDays: number
  }
}

export interface TrainingProgress {
  isTraining: boolean
  startDate: string | null
  currentStats: {
    totalHands: number
    correctDecisions: number
    basicStrategyHands: number
    basicStrategyCorrect: number
    deviationHands: number
    deviationCorrect: number
    countingDrills: number
    countingCorrect: number
    sessionsCompleted: number
    minutesTraining: number
    lastTrainingDate: string | null
    streakDays: number
  }
  snapshots: TrainingSnapshot[]
}

const STORAGE_KEY = "blackjack-training-progress"

const defaultProgress: TrainingProgress = {
  isTraining: false,
  startDate: null,
  currentStats: {
    totalHands: 0,
    correctDecisions: 0,
    basicStrategyHands: 0,
    basicStrategyCorrect: 0,
    deviationHands: 0,
    deviationCorrect: 0,
    countingDrills: 0,
    countingCorrect: 0,
    sessionsCompleted: 0,
    minutesTraining: 0,
    lastTrainingDate: null,
    streakDays: 0,
  },
  snapshots: [],
}

export function useTrainingProgress() {
  const [progress, setProgress] = useState<TrainingProgress>(defaultProgress)
  const [isLoading, setIsLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        setProgress(parsed)
      }
    } catch (error) {
      console.error("Failed to load training progress:", error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Save to localStorage whenever progress changes
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
      } catch (error) {
        console.error("Failed to save training progress:", error)
      }
    }
  }, [progress, isLoading])

  const startTraining = () => {
    setProgress((prev) => ({
      ...prev,
      isTraining: true,
      startDate: new Date().toISOString(),
      currentStats: {
        ...defaultProgress.currentStats,
        lastTrainingDate: new Date().toISOString(),
      },
    }))
  }

  const restartTraining = (saveSnapshot: boolean, label?: string) => {
    setProgress((prev) => {
      const newSnapshots = saveSnapshot && prev.isTraining
        ? [
            ...prev.snapshots,
            {
              id: Date.now().toString(),
              date: new Date().toISOString(),
              label: label || `Training ${prev.snapshots.length + 1}`,
              stats: {
                totalHands: prev.currentStats.totalHands,
                correctDecisions: prev.currentStats.correctDecisions,
                accuracy: prev.currentStats.totalHands > 0
                  ? Math.round((prev.currentStats.correctDecisions / prev.currentStats.totalHands) * 100)
                  : 0,
                basicStrategyAccuracy: prev.currentStats.basicStrategyHands > 0
                  ? Math.round((prev.currentStats.basicStrategyCorrect / prev.currentStats.basicStrategyHands) * 100)
                  : 0,
                deviationAccuracy: prev.currentStats.deviationHands > 0
                  ? Math.round((prev.currentStats.deviationCorrect / prev.currentStats.deviationHands) * 100)
                  : 0,
                countingAccuracy: prev.currentStats.countingDrills > 0
                  ? Math.round((prev.currentStats.countingCorrect / prev.currentStats.countingDrills) * 100)
                  : 0,
                sessionsCompleted: prev.currentStats.sessionsCompleted,
                hoursTraining: Math.round(prev.currentStats.minutesTraining / 60 * 10) / 10,
                streakDays: prev.currentStats.streakDays,
              },
            },
          ]
        : prev.snapshots

      return {
        isTraining: true,
        startDate: new Date().toISOString(),
        currentStats: {
          ...defaultProgress.currentStats,
          lastTrainingDate: new Date().toISOString(),
        },
        snapshots: newSnapshots,
      }
    })
  }

  const recordHand = (type: 'basic' | 'deviation' | 'counting', correct: boolean) => {
    setProgress((prev) => {
      const today = new Date().toDateString()
      const lastDate = prev.currentStats.lastTrainingDate
        ? new Date(prev.currentStats.lastTrainingDate).toDateString()
        : null
      
      let newStreak = prev.currentStats.streakDays
      if (lastDate !== today) {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        if (lastDate === yesterday.toDateString()) {
          newStreak = prev.currentStats.streakDays + 1
        } else if (lastDate !== today) {
          newStreak = 1
        }
      }

      return {
        ...prev,
        currentStats: {
          ...prev.currentStats,
          totalHands: prev.currentStats.totalHands + 1,
          correctDecisions: prev.currentStats.correctDecisions + (correct ? 1 : 0),
          basicStrategyHands: type === 'basic' ? prev.currentStats.basicStrategyHands + 1 : prev.currentStats.basicStrategyHands,
          basicStrategyCorrect: type === 'basic' && correct ? prev.currentStats.basicStrategyCorrect + 1 : prev.currentStats.basicStrategyCorrect,
          deviationHands: type === 'deviation' ? prev.currentStats.deviationHands + 1 : prev.currentStats.deviationHands,
          deviationCorrect: type === 'deviation' && correct ? prev.currentStats.deviationCorrect + 1 : prev.currentStats.deviationCorrect,
          countingDrills: type === 'counting' ? prev.currentStats.countingDrills + 1 : prev.currentStats.countingDrills,
          countingCorrect: type === 'counting' && correct ? prev.currentStats.countingCorrect + 1 : prev.currentStats.countingCorrect,
          lastTrainingDate: new Date().toISOString(),
          streakDays: newStreak,
        },
      }
    })
  }

  const recordSession = (minutes: number) => {
    setProgress((prev) => ({
      ...prev,
      currentStats: {
        ...prev.currentStats,
        sessionsCompleted: prev.currentStats.sessionsCompleted + 1,
        minutesTraining: prev.currentStats.minutesTraining + minutes,
        lastTrainingDate: new Date().toISOString(),
      },
    }))
  }

  const deleteSnapshot = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      snapshots: prev.snapshots.filter((s) => s.id !== id),
    }))
  }

  const getAccuracy = () => {
    if (progress.currentStats.totalHands === 0) return 0
    return Math.round((progress.currentStats.correctDecisions / progress.currentStats.totalHands) * 100)
  }

  const getDaysSinceStart = () => {
    if (!progress.startDate) return 0
    const start = new Date(progress.startDate)
    const now = new Date()
    const diff = now.getTime() - start.getTime()
    return Math.floor(diff / (1000 * 60 * 60 * 24))
  }

  return {
    progress,
    isLoading,
    startTraining,
    restartTraining,
    recordHand,
    recordSession,
    deleteSnapshot,
    getAccuracy,
    getDaysSinceStart,
  }
}
