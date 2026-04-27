"use client"

import { useState, useEffect } from "react"
import type { FlashcardProgress, FlashcardStats } from "@/types/flashcard"

const STORAGE_KEY = "blackjack-flashcard-progress"

const defaultProgress: FlashcardProgress = {
  stats: {},
  settings: {
    includeBasicStrategy: true,
    includeIllustrious18: true,
    includeFab4: true,
    dealerHitsSoft17: false,
    surrenderAllowed: true,
  },
}

export function useFlashcardStorage() {
  const [progress, setProgress] = useState<FlashcardProgress>(defaultProgress)
  const [isLoading, setIsLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Ensure settings exist
        if (!parsed.settings) {
          parsed.settings = defaultProgress.settings
        }
        setProgress(parsed)
      }
    } catch (error) {
      console.error("Failed to load flashcard progress:", error)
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
        console.error("Failed to save flashcard progress:", error)
      }
    }
  }, [progress, isLoading])

  const updateStats = (scenarioId: string, correct: boolean) => {
    setProgress((prev) => {
      const currentStats = prev.stats[scenarioId] || {
        attempts: 0,
        correct: 0,
        repeatCount: 0,
      }

      const newStats: FlashcardStats = {
        attempts: currentStats.attempts + 1,
        correct: currentStats.correct + (correct ? 1 : 0),
        repeatCount: correct ? Math.max(0, currentStats.repeatCount - 1) : Math.min(3, currentStats.repeatCount + 1),
        lastAttempt: new Date(),
      }

      return {
        ...prev,
        stats: {
          ...prev.stats,
          [scenarioId]: newStats,
        },
      }
    })
  }

  const updateSettings = (newSettings: Partial<FlashcardProgress["settings"]>) => {
    setProgress((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...newSettings,
      },
    }))
  }

  const resetProgress = () => {
    setProgress(defaultProgress)
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    progress,
    isLoading,
    updateStats,
    updateSettings,
    resetProgress,
  }
}
