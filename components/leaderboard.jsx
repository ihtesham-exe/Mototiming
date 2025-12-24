const riders = [
  { name: "Marc Marquez", points: 545, color: "bg-red-600" },
  { name: "Alex Marquez", points: 467, color: "bg-blue-600" },
  { name: "Marco Bezzecchi", points: 353, color: "bg-purple-600" },
  { name: "Pedro Acosta", points: 307, color: "bg-orange-500", trend: "up" },
  { name: "Francesco Bagnaia", points: 288, color: "bg-red-700", trend: "down" },
  { name: "Fabio Di Giannantonio", points: 262, color: "bg-yellow-400" },
]

export function Leaderboard() {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">2025 Championship Standings</h2>

      <div className="space-y-2">
        {riders.map((rider, idx) => (
          <div key={idx} className="flex items-center gap-3 p-2 hover:bg-muted/50 rounded transition-colors">
            <div className="text-xs font-bold text-muted-foreground w-6">#{idx + 1}</div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground">{rider.name}</p>
            </div>
            {rider.trend && (
              <span className="text-xs font-bold text-muted-foreground">{rider.trend === "up" ? "↑" : "↓"} 1</span>
            )}
            <div className="flex items-center gap-2">
              <div className={`${rider.color} h-8 w-16 rounded flex items-center justify-center`}>
                <span className="text-sm font-black text-white">{rider.points}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-4 rounded transition-colors text-sm">
        Standings & Stats
      </button>
    </div>
  )
}
