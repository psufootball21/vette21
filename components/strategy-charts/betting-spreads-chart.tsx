"use client"

export function BettingSpreadChart() {
  const spreads = [
    {
      bankroll: "$5,000",
      minBet: "$10",
      spread: "1-8",
      tc0: "$10",
      tc1: "$20",
      tc2: "$40",
      tc3: "$60",
      tc4: "$80",
      tc5: "$80",
      ror: "2%",
    },
    {
      bankroll: "$10,000",
      minBet: "$15",
      spread: "1-10",
      tc0: "$15",
      tc1: "$30",
      tc2: "$60",
      tc3: "$90",
      tc4: "$120",
      tc5: "$150",
      ror: "1.5%",
    },
    {
      bankroll: "$20,000",
      minBet: "$25",
      spread: "1-12",
      tc0: "$25",
      tc1: "$50",
      tc2: "$100",
      tc3: "$150",
      tc4: "$200",
      tc5: "$300",
      ror: "1%",
    },
    {
      bankroll: "$50,000",
      minBet: "$50",
      spread: "1-12",
      tc0: "$50",
      tc1: "$100",
      tc2: "$200",
      tc3: "$300",
      tc4: "$400",
      tc5: "$600",
      ror: "0.5%",
    },
  ]

  const wongingStrategy = [
    { trueCount: "< -1", action: "Leave table or don't play" },
    { trueCount: "-1 to 0", action: "Minimum bet or sit out" },
    { trueCount: "+1", action: "Enter table with minimum bet" },
    { trueCount: "+2", action: "2x minimum bet" },
    { trueCount: "+3 or higher", action: "Full spread based on count" },
  ]

  return (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="text-xl font-bold mb-2">Optimal Betting Spreads</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Risk-adjusted betting strategies for various bankroll sizes
        </p>
      </div>

      {/* Betting Spreads Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">Bankroll</th>
              <th className="border border-gray-300 p-2">Min Bet</th>
              <th className="border border-gray-300 p-2">Spread</th>
              <th className="border border-gray-300 p-2">TC ≤ 0</th>
              <th className="border border-gray-300 p-2">TC +1</th>
              <th className="border border-gray-300 p-2">TC +2</th>
              <th className="border border-gray-300 p-2">TC +3</th>
              <th className="border border-gray-300 p-2">TC +4</th>
              <th className="border border-gray-300 p-2">TC +5</th>
              <th className="border border-gray-300 p-2">RoR</th>
            </tr>
          </thead>
          <tbody>
            {spreads.map((spread, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2 font-semibold">{spread.bankroll}</td>
                <td className="border border-gray-300 p-2">{spread.minBet}</td>
                <td className="border border-gray-300 p-2 font-bold text-blue-600">{spread.spread}</td>
                <td className="border border-gray-300 p-2 text-center">{spread.tc0}</td>
                <td className="border border-gray-300 p-2 text-center bg-yellow-50">{spread.tc1}</td>
                <td className="border border-gray-300 p-2 text-center bg-green-50">{spread.tc2}</td>
                <td className="border border-gray-300 p-2 text-center bg-green-100">{spread.tc3}</td>
                <td className="border border-gray-300 p-2 text-center bg-green-200">{spread.tc4}</td>
                <td className="border border-gray-300 p-2 text-center bg-green-300">{spread.tc5}</td>
                <td className="border border-gray-300 p-2 text-center font-semibold">{spread.ror}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Wonging Strategy */}
      <div>
        <h4 className="text-lg font-semibold mb-3">Wonging (Back Counting) Strategy</h4>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-2">True Count</th>
                <th className="border border-gray-300 p-2">Recommended Action</th>
              </tr>
            </thead>
            <tbody>
              {wongingStrategy.map((strategy, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-2 font-bold text-center">{strategy.trueCount}</td>
                  <td className="border border-gray-300 p-2">{strategy.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Key Notes */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Bankroll Management:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Never bet more than 1-2% of bankroll on a single hand</li>
            <li>Keep separate bankrolls for different casinos</li>
            <li>Adjust spread based on heat and casino tolerance</li>
            <li>RoR = Risk of Ruin (probability of losing entire bankroll)</li>
          </ul>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <h4 className="font-semibold mb-2">Spread Guidelines:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Wider spreads = higher EV but more heat</li>
            <li>1-8 spread suitable for most casinos</li>
            <li>1-12+ spreads may attract attention</li>
            <li>Adjust for penetration and rule variations</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
