"use client"

interface BasicStrategyChartProps {
  deckCount: number
}

export function BasicStrategyChart({ deckCount }: BasicStrategyChartProps) {
  const dealerCards = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "A"]

  // Hard totals strategy
  const hardTotals = [
    { hand: "17-20", strategy: ["S", "S", "S", "S", "S", "S", "S", "S", "S", "S"] },
    { hand: "16", strategy: ["S", "S", "S", "S", "S", "H", "H", "H", "H", "H"] },
    { hand: "15", strategy: ["S", "S", "S", "S", "S", "H", "H", "H", "H", "H"] },
    { hand: "13-14", strategy: ["S", "S", "S", "S", "S", "H", "H", "H", "H", "H"] },
    { hand: "12", strategy: ["H", "H", "S", "S", "S", "H", "H", "H", "H", "H"] },
    { hand: "11", strategy: ["D", "D", "D", "D", "D", "D", "D", "D", "D", "D"] },
    { hand: "10", strategy: ["D", "D", "D", "D", "D", "D", "D", "D", "H", "H"] },
    { hand: "9", strategy: ["H", "D", "D", "D", "D", "H", "H", "H", "H", "H"] },
    { hand: "5-8", strategy: ["H", "H", "H", "H", "H", "H", "H", "H", "H", "H"] },
  ]

  // Soft totals strategy
  const softTotals = [
    { hand: "A,9", strategy: ["S", "S", "S", "S", "S", "S", "S", "S", "S", "S"] },
    { hand: "A,8", strategy: ["S", "S", "S", "S", "D", "S", "S", "S", "S", "S"] },
    { hand: "A,7", strategy: ["D", "D", "D", "D", "D", "S", "S", "H", "H", "H"] },
    { hand: "A,6", strategy: ["H", "D", "D", "D", "D", "H", "H", "H", "H", "H"] },
    { hand: "A,4-5", strategy: ["H", "H", "D", "D", "D", "H", "H", "H", "H", "H"] },
    { hand: "A,2-3", strategy: ["H", "H", "H", "D", "D", "H", "H", "H", "H", "H"] },
  ]

  // Pairs strategy
  const pairs = [
    { hand: "A,A", strategy: ["P", "P", "P", "P", "P", "P", "P", "P", "P", "P"] },
    { hand: "10,10", strategy: ["S", "S", "S", "S", "S", "S", "S", "S", "S", "S"] },
    { hand: "9,9", strategy: ["P", "P", "P", "P", "P", "S", "P", "P", "S", "S"] },
    { hand: "8,8", strategy: ["P", "P", "P", "P", "P", "P", "P", "P", "P", "P"] },
    { hand: "7,7", strategy: ["P", "P", "P", "P", "P", "P", "H", "H", "H", "H"] },
    { hand: "6,6", strategy: ["P", "P", "P", "P", "P", "H", "H", "H", "H", "H"] },
    { hand: "5,5", strategy: ["D", "D", "D", "D", "D", "D", "D", "D", "H", "H"] },
    { hand: "4,4", strategy: ["H", "H", "H", "P", "P", "H", "H", "H", "H", "H"] },
    { hand: "2,2-3,3", strategy: ["P", "P", "P", "P", "P", "P", "H", "H", "H", "H"] },
  ]

  const getActionColor = (action: string) => {
    switch (action) {
      case "S":
        return "bg-red-100 text-red-900"
      case "H":
        return "bg-blue-100 text-blue-900"
      case "D":
        return "bg-green-100 text-green-900"
      case "P":
        return "bg-yellow-100 text-yellow-900"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="text-xl font-bold mb-2">Basic Strategy - {deckCount} Deck(s)</h3>
        <p className="text-sm text-muted-foreground mb-4">
          H = Hit, S = Stand, D = Double (hit if not allowed), P = Split
        </p>
      </div>

      {/* Hard Totals */}
      <div>
        <h4 className="text-lg font-semibold mb-3">Hard Totals</h4>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Player Hand</th>
                {dealerCards.map((card) => (
                  <th key={card} className="border border-gray-300 p-2">
                    {card}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {hardTotals.map((row) => (
                <tr key={row.hand}>
                  <td className="border border-gray-300 p-2 font-semibold">{row.hand}</td>
                  {row.strategy.map((action, idx) => (
                    <td
                      key={idx}
                      className={`border border-gray-300 p-2 text-center font-bold ${getActionColor(action)}`}
                    >
                      {action}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Soft Totals */}
      <div>
        <h4 className="text-lg font-semibold mb-3">Soft Totals</h4>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Player Hand</th>
                {dealerCards.map((card) => (
                  <th key={card} className="border border-gray-300 p-2">
                    {card}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {softTotals.map((row) => (
                <tr key={row.hand}>
                  <td className="border border-gray-300 p-2 font-semibold">{row.hand}</td>
                  {row.strategy.map((action, idx) => (
                    <td
                      key={idx}
                      className={`border border-gray-300 p-2 text-center font-bold ${getActionColor(action)}`}
                    >
                      {action}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pairs */}
      <div>
        <h4 className="text-lg font-semibold mb-3">Pairs</h4>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">Player Hand</th>
                {dealerCards.map((card) => (
                  <th key={card} className="border border-gray-300 p-2">
                    {card}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pairs.map((row) => (
                <tr key={row.hand}>
                  <td className="border border-gray-300 p-2 font-semibold">{row.hand}</td>
                  {row.strategy.map((action, idx) => (
                    <td
                      key={idx}
                      className={`border border-gray-300 p-2 text-center font-bold ${getActionColor(action)}`}
                    >
                      {action}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
