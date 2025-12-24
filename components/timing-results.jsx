const results = [
  {
    position: 1,
    rider: "Raul FERNANDEZ",
    number: 25,
    bestLap: "1:29.373",
    lapCount: "43 / 52",
    lastLap: "2:23.164",
    gapP: "0.000",
    gapF: "0.000",
    team: "Trackhouse MotoGP Team",
    flag: "🇪🇸",
  },
  {
    position: 2,
    rider: "Marco BEZZECCHI",
    number: 72,
    bestLap: "1:29.400",
    lapCount: "46 / 60",
    lastLap: "1:37.252",
    gapP: "0.027",
    gapF: "0.027",
    team: "Aprilia Racing",
    flag: "🇮🇹",
  },
  {
    position: 3,
    rider: "Alex MARQUEZ",
    number: 73,
    bestLap: "1:29.457",
    lapCount: "42 / 53",
    lastLap: "1:37.533",
    gapP: "0.057",
    gapF: "0.084",
    team: "BK8 Gresini Racing MotoGP",
    flag: "🇪🇸",
  },
]

export function TimingResults() {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-foreground">Timing Dashboard</h2>
          <p className="text-xs text-muted-foreground mt-1">MotoGP Session 1 • FINISHED</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 bg-cyan-500 text-black font-bold text-sm rounded">Live Timing</button>
          <button className="px-3 py-1.5 bg-muted text-foreground font-bold text-sm rounded">Previous Sessions</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">P</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Rider</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">#</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Best Lap</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Lap</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Last Lap</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Gap P.</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Gap F.</th>
              <th className="text-left py-3 px-2 font-semibold text-muted-foreground text-xs">Team</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, idx) => (
              <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 font-bold text-foreground">{result.position}</td>
                <td className="py-3 px-2">
                  <span className="mr-2">{result.flag}</span>
                  <span className="font-semibold text-foreground">{result.rider}</span>
                </td>
                <td className="py-3 px-2">
                  <span className="bg-muted text-foreground px-2 py-1 rounded text-xs font-bold">{result.number}</span>
                </td>
                <td className="py-3 px-2 text-cyan-400 font-mono">{result.bestLap}</td>
                <td className="py-3 px-2 text-foreground">{result.lapCount}</td>
                <td className="py-3 px-2 text-foreground font-mono">{result.lastLap}</td>
                <td className="py-3 px-2 text-foreground">{result.gapP}</td>
                <td className="py-3 px-2 text-foreground">{result.gapF}</td>
                <td className="py-3 px-2 text-xs text-muted-foreground">{result.team}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
