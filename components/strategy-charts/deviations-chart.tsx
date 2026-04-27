"use client"

export function DeviationsChart() {
  const hiLoDeviations = [
    { index: 1, play: "16 vs 10", trueCount: "0", action: "Stand instead of Hit", frequency: "Very Common" },
    { index: 2, play: "15 vs 10", trueCount: "+4", action: "Stand instead of Hit", frequency: "Common" },
    { index: 3, play: "Insurance", trueCount: "+3", action: "Take Insurance", frequency: "Very Common" },
    { index: 4, play: "16 vs 9", trueCount: "+5", action: "Stand instead of Hit", frequency: "Common" },
    { index: 5, play: "13 vs 2", trueCount: "-1", action: "Hit instead of Stand", frequency: "Common" },
    { index: 6, play: "12 vs 3", trueCount: "+2", action: "Stand instead of Hit", frequency: "Common" },
    { index: 7, play: "12 vs 2", trueCount: "+3", action: "Stand instead of Hit", frequency: "Common" },
    { index: 8, play: "11 vs A", trueCount: "+1", action: "Double instead of Hit", frequency: "Very Common" },
    { index: 9, play: "9 vs 2", trueCount: "+1", action: "Double instead of Hit", frequency: "Common" },
    { index: 10, play: "10 vs 10", trueCount: "+4", action: "Double instead of Hit", frequency: "Common" },
    { index: 11, play: "12 vs 4", trueCount: "0", action: "Stand instead of Hit", frequency: "Common" },
    { index: 12, play: "12 vs 5", trueCount: "-2", action: "Hit instead of Stand", frequency: "Uncommon" },
    { index: 13, play: "13 vs 3", trueCount: "-2", action: "Hit instead of Stand", frequency: "Uncommon" },
    { index: 14, play: "16 vs 8", trueCount: "+5", action: "Stand instead of Hit", frequency: "Rare" },
    { index: 15, play: "15 vs 9", trueCount: "+2", action: "Stand instead of Hit", frequency: "Common" },
    { index: 16, play: "15 vs A", trueCount: "+1", action: "Stand instead of Hit", frequency: "Common" },
    { index: 17, play: "9 vs 7", trueCount: "+3", action: "Double instead of Hit", frequency: "Uncommon" },
    { index: 18, play: "16 vs A", trueCount: "+3", action: "Stand instead of Hit", frequency: "Uncommon" },
  ]

  const getFrequencyColor = (frequency: string) => {
    switch (frequency) {
      case "Very Common":
        return "bg-green-100 text-green-900"
      case "Common":
        return "bg-blue-100 text-blue-900"
      case "Uncommon":
        return "bg-yellow-100 text-yellow-900"
      case "Rare":
        return "bg-orange-100 text-orange-900"
      default:
        return ""
    }
  }

  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-xl font-bold mb-2">Hi-Lo Illustrious 18 Deviations</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Top 18 playing deviations ranked by importance and frequency for the Hi-Lo card counting system
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 p-2">#</th>
              <th className="border border-gray-300 p-2">Play</th>
              <th className="border border-gray-300 p-2">True Count</th>
              <th className="border border-gray-300 p-2">Action</th>
              <th className="border border-gray-300 p-2">Frequency</th>
            </tr>
          </thead>
          <tbody>
            {hiLoDeviations.map((deviation) => (
              <tr key={deviation.index} className="hover:bg-gray-50">
                <td className="border border-gray-300 p-2 text-center font-bold">{deviation.index}</td>
                <td className="border border-gray-300 p-2 font-semibold">{deviation.play}</td>
                <td className="border border-gray-300 p-2 text-center font-bold text-blue-600">
                  {deviation.trueCount}
                </td>
                <td className="border border-gray-300 p-2">{deviation.action}</td>
                <td className="border border-gray-300 p-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getFrequencyColor(deviation.frequency)}`}>
                    {deviation.frequency}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-semibold mb-2">How to Use This Chart:</h4>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Deviations are listed in order of importance (EV contribution)</li>
          <li>Focus on mastering the top 10 deviations first</li>
          <li>Positive true count indicates player advantage</li>
          <li>Negative true count indicates dealer advantage</li>
          <li>Practice each deviation until it becomes automatic</li>
          <li>Hi-Lo system: +1 for 2-6, 0 for 7-9, -1 for 10-A</li>
        </ul>
      </div>
    </div>
  )
}
