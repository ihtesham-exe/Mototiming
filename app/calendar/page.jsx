"use client"

import { Sidebar } from "@/components/sidebar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RefreshCw } from "lucide-react"

const events = [
  {
    id: 1,
    dates: "JAN 29th - 31st",
    country: "🇲🇾",
    circuit: "Malaysia • Petronas Sepang International Circuit",
    name: "SHAKEDOWN TEST",
    sessions: [{ type: "SPR", time: "8AM" }],
  },
  {
    id: 2,
    dates: "FEB 3rd - 5th",
    country: "🇲🇾",
    circuit: "Malaysia • Petronas Sepang International Circuit",
    name: "SEPANG TEST",
    sessions: [{ type: "RAC", time: "8AM" }],
  },
  {
    id: 3,
    dates: "FEB 21st - 22nd",
    country: "🇹🇭",
    circuit: "Thailand • Chang International Circuit",
    name: "BURIRAM TEST",
    sessions: [
      { type: "SPR", time: "8AM" },
      { type: "RAC", time: "8AM" },
    ],
  },
  {
    id: 4,
    dates: "FEB 27th - MAR 1st",
    country: "🇹🇭",
    circuit: "Thailand • Chang International Circuit",
    name: "BURIRAM",
    sessions: [
      { type: "SPR", time: "8AM" },
      { type: "RAC", time: "8AM" },
    ],
  },
  {
    id: 5,
    dates: "MAR 20th - 22nd",
    country: "🇧🇷",
    circuit: "Brazil • Autódromo Internacional de Goiânia – Ayrton Senna",
    name: "GOIÂNIA",
    sessions: [
      { type: "SPR", time: "8AM" },
      { type: "RAC", time: "8AM" },
    ],
  },
  {
    id: 6,
    dates: "MAR 27th - 29th",
    country: "🇺🇸",
    circuit: "United States • Circuit Of The Americas",
    name: "AUSTIN",
    sessions: [
      { type: "SPR", time: "8AM" },
      { type: "RAC", time: "8AM" },
    ],
  },
]

export default function CalendarPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-foreground">MotoGP 2026 Season Calendar</h1>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <RefreshCw size={16} />
              Sync...
            </Button>
          </div>

          <Tabs defaultValue="upcoming" className="mb-8">
            <TabsList className="grid w-max grid-cols-4 gap-2">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="tests">Tests</TabsTrigger>
              <TabsTrigger value="races">Races</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <Card
                    key={event.id}
                    className="bg-slate-900 border-slate-800 hover:border-cyan-500/50 transition-colors"
                  >
                    <CardHeader className="pb-3">
                      <div className="space-y-2">
                        <CardTitle className="text-2xl font-bold text-white">{event.dates}</CardTitle>
                        <p className="text-sm text-gray-400">
                          {event.country} {event.circuit}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <h3 className="text-xl font-bold text-white">{event.name}</h3>
                      <div className="flex flex-wrap gap-2">
                        {event.sessions.map((session, idx) => (
                          <div key={idx} className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded text-sm font-medium">
                            {session.type} {session.time}
                          </div>
                        ))}
                      </div>
                      <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white">Event schedule</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="tests" className="mt-6">
              <div className="text-center py-8 text-gray-400">Filter tests only - coming soon</div>
            </TabsContent>

            <TabsContent value="races" className="mt-6">
              <div className="text-center py-8 text-gray-400">Filter races only - coming soon</div>
            </TabsContent>

            <TabsContent value="all" className="mt-6">
              <div className="text-center py-8 text-gray-400">All events - coming soon</div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
