"use client"

import { useCallback, useRef } from "react"

interface SoundEffects {
  cardDeal: () => void
  cardFlip: () => void
  chipPlace: () => void
  win: () => void
  lose: () => void
  push: () => void
}

export function useSoundEffects(): SoundEffects {
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({})

  const playSound = useCallback((soundName: string, volume = 0.5) => {
    try {
      if (!audioRefs.current[soundName]) {
        audioRefs.current[soundName] = new Audio(`/sounds/${soundName}.mp3`)
        audioRefs.current[soundName].volume = volume
      }

      const audio = audioRefs.current[soundName]
      audio.currentTime = 0
      audio.play().catch(() => {
        // Silently handle audio play failures (user interaction required)
      })
    } catch (error) {
      // Silently handle audio creation failures
    }
  }, [])

  return {
    cardDeal: () => playSound("card-deal", 0.4),
    cardFlip: () => playSound("card-flip", 0.3),
    chipPlace: () => playSound("chip-place", 0.5),
    win: () => playSound("win", 0.6),
    lose: () => playSound("lose", 0.4),
    push: () => playSound("push", 0.3),
  }
}
