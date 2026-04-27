"use client"

export function TrueCountConversionChart() {
  const decksRemaining = [6, 5, 4, 3, 2, 1, 0.5]
  const runningCounts = [-6, -4, -2, 0, 2, 4, 6, 8, 10, 12]

  const calculateTrueCount = (rc: number, decks: number): string => {
    if (decks === 0) return "N/A"
    const tc = rc / decks
    return tc > 0 ? `+${tc.toFixed(1)}` : tc.toFixed(1)
  }

  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-xl font-bold mb-2">True Count Conversion Chart</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Convert running count to true count based on decks remaining
        </p>
      </div>

      {/* Conversion Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Running Count</th>
              {decksRemaining.map((deck) => (
                <th key={deck} className="border border-gray-300 p-2">
                  {deck} Deck{deck !== 1 && deck !== 0.5 ? "s" : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {runningCounts.map((rc) => (
              <tr key={rc} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2 text-center font-bold">{rc > 0 ? `+${rc}` : rc}</td>
                {decksRemaining.map((deck) => {
                  const tc = calculateTrueCount(rc, deck)
                  const value = Number.parseFloat(tc)
                  const bgColor =
                    value >= 2 ? "bg-green-100" : value >= 1 ? "bg-yellow-50" : value <= -2 ? "bg-red-100" : ""
                  return (
                    <td key={deck} className={`border border-gray-300 p-2 text-center font-semibold ${bgColor}`}>
                      {tc}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Reference Formula */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold mb-2">Formula:</h4>
        <p className="text-lg font-mono mb-2">True Count = Running Count ÷ Decks Remaining</p>
        <div className="space-y-1 text-sm">
          <p>
            <strong>Example 1:</strong> Running Count = +8, Decks Remaining = 4 → True Count = +2
          </p>
          <p>
            <strong>Example 2:</strong> Running Count = +6, Decks Remaining = 1.5 → True Count = +4
          </p>
          <p>
            <strong>Example 3:</strong> Running Count = -4, Decks Remaining = 2 → True Count = -2
          </p>
        </div>
      </div>

      {/* Estimation Tips */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Estimating Decks Remaining:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>6-deck shoe ≈ 3 inches tall</li>
            <li>Each deck ≈ 0.5 inches</li>
            <li>Discard tray helps estimate cards played</li>
            <li>Round to nearest half deck for quick calculation</li>
            <li>Practice visual estimation regularly</li>
          </ul>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Mental Math Shortcuts:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Divide by 2: If RC = +10, 5 decks → TC ≈ +2</li>
            <li>Half deck remaining: Double the running count</li>
            <li>One deck remaining: RC = TC</li>
            <li>Round true count to nearest integer</li>
            <li>Negative counts work the same way</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
