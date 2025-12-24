export function UpcomingEvent({ timeLeft }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h2 className="text-lg font-bold text-foreground mb-4">Upcoming Event</h2>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm">🇹🇭</span>
          <h3 className="text-foreground font-semibold">Thailand • Chang International Circuit</h3>
        </div>
        <h1 className="text-3xl font-black text-foreground mb-2">BURIRAM</h1>
        <p className="text-sm text-muted-foreground">27 FEB - 01 MAR</p>
      </div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {Object.entries(timeLeft).map(([label, value]) => (
          <div key={label} className="bg-red-900 rounded p-4 text-center">
            <div className="text-3xl font-black text-white">{String(value).padStart(2, "0")}</div>
            <div className="text-xs font-semibold text-red-100 mt-2 capitalize">
              {label === "hours" ? "Hours" : label === "minutes" ? "Minutes" : label === "seconds" ? "Seconds" : "Days"}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-muted rounded p-3 mb-6">
        <p className="text-xs font-semibold text-muted-foreground mb-2">KEY SESSIONS</p>
        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-cyan-500 text-black text-xs font-bold rounded">SPR Saturday 8AM</span>
          <span className="px-3 py-1.5 bg-muted-foreground/20 text-foreground text-xs font-bold rounded">
            RAC Sunday 8AM
          </span>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-black font-bold py-2 px-4 rounded transition-colors">
          Event Schedule
        </button>
        <button className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-bold py-2 px-4 rounded transition-colors">
          Full Calendar
        </button>
      </div>
    </div>
  )
}
