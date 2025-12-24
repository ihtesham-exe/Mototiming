import { Home, Calendar, Trophy, BarChart3, Users, Play, Zap } from "lucide-react"
import Link from "next/link"

const navItems = [
  { icon: Home, label: "Dashboard", href: "/" },
  { icon: Calendar, label: "Calendar", href: "/calendar" },
  { icon: Trophy, label: "Results", href: "/results", badge: "NEW" },
  { icon: BarChart3, label: "Stats", href: "/stats", badge: "NEW" },
  { icon: Users, label: "Riders", href: "/riders", badge: "NEW" },
  { icon: Play, label: "Watch Live", href: "/watch-live" },
  { icon: Zap, label: "Sponsorships", href: "/sponsorships" },
]

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-sidebar p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-sidebar-foreground">RaceTiming</h1>
        <p className="text-xs text-sidebar-foreground/60 mt-1">Motorsports Hub</p>
      </div>

      <nav className="space-y-2 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors"
            >
              <Icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
              {item.badge && (
                <span className="ml-auto text-xs px-2 py-0.5 bg-cyan-500 text-black rounded font-semibold">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="pt-6 border-t border-border space-y-4">
        <div className="bg-sidebar-accent/10 p-4 rounded-lg">
          <h3 className="text-sm font-bold text-sidebar-foreground mb-2">Live Updates</h3>
          <p className="text-xs text-sidebar-foreground/70">Follow real-time race data and standings</p>
        </div>
      </div>
    </aside>
  )
}
