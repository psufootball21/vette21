interface ChipStackProps {
  amount: number
  size?: "sm" | "md" | "lg"
}

export default function ChipStack({ amount, size = "md" }: ChipStackProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-base",
  }

  const getChipColor = (value: number) => {
    if (value >= 1000) return "from-purple-600 to-purple-800 border-purple-900"
    if (value >= 500) return "from-orange-600 to-orange-800 border-orange-900"
    if (value >= 100) return "from-gray-800 to-gray-900 border-gray-950"
    if (value >= 25) return "from-green-600 to-green-800 border-green-900"
    if (value >= 5) return "from-red-600 to-red-800 border-red-900"
    return "from-blue-600 to-blue-800 border-blue-900"
  }

  const chipDenominations = [1000, 500, 100, 25, 5, 1]
  const chips: { value: number; count: number }[] = []

  let remaining = Math.max(0, amount)
  for (const denom of chipDenominations) {
    const count = Math.floor(remaining / denom)
    if (count > 0) {
      chips.push({ value: denom, count: Math.min(count, 5) })
      remaining -= count * denom
    }
  }

  if (chips.length === 0 || amount <= 0) {
    return <div className="text-sm text-muted-foreground">$0</div>
  }

  return (
    <div className="flex gap-1 items-end">
      {chips.map((chip, idx) => (
        <div key={idx} className="relative">
          {Array.from({ length: chip.count }).map((_, i) => (
            <div
              key={i}
              className={`${sizeClasses[size]} rounded-full bg-gradient-to-br ${getChipColor(chip.value)} border-4 flex items-center justify-center text-white font-bold shadow-lg`}
              style={{ marginTop: i === 0 ? 0 : -8 }}
            >
              {i === chip.count - 1 && `$${chip.value}`}
            </div>
          ))}
        </div>
      ))}
      <div className="ml-2 text-sm font-semibold">${amount}</div>
    </div>
  )
}
