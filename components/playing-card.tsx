"use client"

interface PlayingCardProps {
  value: string
  suit: string
  faceDown?: boolean
  size?: "sm" | "md" | "lg" | "xl"
}

export default function PlayingCard({ value, suit, faceDown = false, size = "md" }: PlayingCardProps) {
  const getSuitSymbol = (suit: string): string => {
    if (!suit) return ""
    switch (suit.toLowerCase()) {
      case "hearts":
        return "♥"
      case "diamonds":
        return "♦"
      case "clubs":
        return "♣"
      case "spades":
        return "♠"
      default:
        return ""
    }
  }

  const getSuitColor = (suit: string): string => {
    if (!suit) return "text-gray-500"
    const suitLower = suit.toLowerCase()
    return suitLower === "hearts" || suitLower === "diamonds" ? "text-red-600" : "text-gray-900"
  }

  const sizeClasses = {
    sm: "w-16 h-24 text-xs",
    md: "w-20 h-28 text-sm",
    lg: "w-24 h-36 text-base",
    xl: "w-32 h-48 text-lg",
  }

  const pipSizeClasses = {
    sm: "text-base",
    md: "text-lg",
    lg: "text-xl",
    xl: "text-2xl",
  }

  const faceSizeClasses = {
    sm: "text-2xl",
    md: "text-3xl",
    lg: "text-4xl",
    xl: "text-5xl",
  }

  const suitSymbol = getSuitSymbol(suit)
  const suitColor = getSuitColor(suit)

  const renderPips = () => {
    const pipClass = `${pipSizeClasses[size]} ${suitColor}`
    const numValue = value === "A" ? 1 : ["J", "Q", "K"].includes(value) ? 0 : Number.parseInt(value)

    if (value === "A") {
      return (
        <div className="flex items-center justify-center h-full">
          <span className={`${faceSizeClasses[size]} ${suitColor}`}>{suitSymbol}</span>
        </div>
      )
    }

    if (["J", "Q", "K"].includes(value)) {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-1">
          <span className={`${pipClass}`}>{suitSymbol}</span>
          <span className={faceSizeClasses[size]}>{value === "J" ? "🤴" : value === "Q" ? "👸" : "👑"}</span>
          <span className={`${sizeClasses[size].split(" ")[2]} ${suitColor} font-bold`}>
            {value === "J" ? "JACK" : value === "Q" ? "QUEEN" : "KING"}
          </span>
        </div>
      )
    }

    // Number card pip arrangements
    const pipPositions: { [key: number]: JSX.Element } = {
      2: (
        <div className="flex flex-col justify-between h-full py-2">
          <div className="flex justify-center">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
          <div className="flex justify-center rotate-180">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      3: (
        <div className="flex flex-col justify-between h-full py-2">
          <div className="flex justify-center">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
          <div className="flex justify-center">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
          <div className="flex justify-center rotate-180">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      4: (
        <div className="grid grid-cols-2 gap-2 h-full p-2">
          <span className={pipClass}>{suitSymbol}</span>
          <span className={pipClass}>{suitSymbol}</span>
          <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
          <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
        </div>
      ),
      5: (
        <div className="relative h-full p-2">
          <div className="grid grid-cols-2 gap-2">
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      6: (
        <div className="grid grid-cols-2 gap-2 h-full p-2">
          <span className={pipClass}>{suitSymbol}</span>
          <span className={pipClass}>{suitSymbol}</span>
          <span className={pipClass}>{suitSymbol}</span>
          <span className={pipClass}>{suitSymbol}</span>
          <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
          <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
        </div>
      ),
      7: (
        <div className="relative h-full p-2">
          <div className="grid grid-cols-2 gap-2">
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
          </div>
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      8: (
        <div className="relative h-full p-2">
          <div className="grid grid-cols-2 gap-2">
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={pipClass}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
          </div>
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
          <div className="absolute top-2/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rotate-180">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      9: (
        <div className="relative h-full p-2">
          <div className="grid grid-cols-2 gap-1">
            <div className="flex flex-col justify-between">
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            </div>
            <div className="flex flex-col justify-between">
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <span className={pipClass}>{suitSymbol}</span>
          </div>
        </div>
      ),
      10: (
        <div className="relative h-full p-2">
          <div className="grid grid-cols-2 gap-1">
            <div className="flex flex-col justify-between">
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            </div>
            <div className="flex flex-col justify-between">
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={pipClass}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
              <span className={`${pipClass} rotate-180`}>{suitSymbol}</span>
            </div>
          </div>
        </div>
      ),
    }

    return pipPositions[numValue] || null
  }

  if (faceDown) {
    return (
      <div
        className={`${sizeClasses[size]} relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg flex items-center justify-center border-4 border-gray-300 font-mono`}
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,.05)_10px,rgba(255,255,255,.05)_20px)]" />
        <div className="text-4xl opacity-20 flex gap-2">
          <span>♠</span>
          <span>♥</span>
          <span>♦</span>
          <span>♣</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`${sizeClasses[size]} relative bg-white rounded-lg shadow-lg border-4 border-gray-400 flex flex-col font-mono`}
    >
      {/* Inner border for premium look */}
      <div className="absolute inset-1 border border-gray-300 rounded" />

      {/* Top-left corner index */}
      <div className={`absolute top-1 left-1 flex flex-col items-center leading-none ${suitColor}`}>
        <span className="font-bold">{value}</span>
        <span className={pipSizeClasses[size]}>{suitSymbol}</span>
      </div>

      {/* Bottom-right corner index (rotated) */}
      <div className={`absolute bottom-1 right-1 flex flex-col items-center leading-none ${suitColor} rotate-180`}>
        <span className="font-bold">{value}</span>
        <span className={pipSizeClasses[size]}>{suitSymbol}</span>
      </div>

      {/* Center pips */}
      <div className="flex-1 flex items-center justify-center px-2 py-4">{renderPips()}</div>
    </div>
  )
}
