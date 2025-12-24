"use client"

import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const results = [
  {
    pos: 1,
    rider: "Raul Fernandez",
    num: 25,
    bestLap: "1:29.373",
    laps: "43 / 52",
    gap: "-",
    gapF: "-",
    topSpeed: "318",
    country: "🇪🇸",
    team: "Trackhouse MotoGP Team",
  },
  {
    pos: 2,
    rider: "Marco Bezzecchi",
    num: 72,
    bestLap: "1:29.400",
    laps: "46 / 60",
    gap: "0.027",
    gapF: "0.027",
    topSpeed: "317",
    country: "🇮🇹",
    team: "Aprilia Racing",
  },
  {
    pos: 3,
    rider: "Alex Marquez",
    num: 73,
    bestLap: "1:29.457",
    laps: "42 / 53",
    gap: "0.057",
    gapF: "0.084",
    topSpeed: "316",
    country: "🇪🇸",
    team: "BK8 Gresini Racing MotoGP",
  },
  {
    pos: 4,
    rider: "Fermin Aldeguer",
    num: 54,
    bestLap: "1:29.550",
    laps: "47 / 55",
    gap: "0.093",
    gapF: "0.177",
    topSpeed: "315",
    country: "🇪🇸",
    team: "BK8 Gresini Racing MotoGP",
  },
  {
    pos: 5,
    rider: "Pedro Acosta",
    num: 37,
    bestLap: "1:29.581",
    laps: "38 / 53",
    gap: "0.031",
    gapF: "0.208",
    topSpeed: "314",
    country: "🇪🇸",
    team: "Red Bull KTM Factory Racing",
  },
]

export default function ResultsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">
            Season Results for MotoGP, Moto2, Moto3, and MotoE
          </h1>

          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex gap-2">
              <Select defaultValue="2026">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                </SelectContent>
              </Select>

              <Select defaultValue="valencia">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="valencia">Valencia Test, 18 Nov</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Select defaultValue="motogp">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="motogp">MotoGP</SelectItem>
                  <SelectItem value="moto2">Moto2</SelectItem>
                  <SelectItem value="moto3">Moto3</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">FP1</Button>
            </div>
          </div>

          <div className="flex gap-2 mb-6 text-sm text-gray-400">
            <span>CLEAR 17°</span>
            <span>•</span>
            <span>TRACK DRY 18°</span>
            <span>•</span>
            <span>HUMIDITY 60%</span>
          </div>

          <Card className="bg-slate-900 border-slate-800">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-4">
                <div className="bg-red-700 px-4 py-2 rounded font-bold text-white text-sm">CLASSIFICATION</div>
                <div className="text-orange-500 text-2xl">🏁</div>
                <span className="font-bold text-white">MotoTiming</span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-gray-300">P</TableHead>
                      <TableHead className="text-gray-300">Rider</TableHead>
                      <TableHead className="text-gray-300">#</TableHead>
                      <TableHead className="text-gray-300">Best Lap</TableHead>
                      <TableHead className="text-gray-300">Lap</TableHead>
                      <TableHead className="text-gray-300">Gap P.</TableHead>
                      <TableHead className="text-gray-300">Gap F.</TableHead>
                      <TableHead className="text-gray-300">Top Speed</TableHead>
                      <TableHead className="text-gray-300">Country</TableHead>
                      <TableHead className="text-gray-300">Team</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {results.map((result) => (
                      <TableRow key={result.pos} className="border-slate-700">
                        <TableCell className="text-white font-bold">{result.pos}</TableCell>
                        <TableCell className="text-white">{result.rider}</TableCell>
                        <TableCell>
                          <span className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                            {result.num}
                          </span>
                        </TableCell>
                        <TableCell className="text-cyan-400">{result.bestLap}</TableCell>
                        <TableCell className="text-gray-300">{result.laps}</TableCell>
                        <TableCell className="text-gray-300">{result.gap}</TableCell>
                        <TableCell className="text-gray-300">{result.gapF}</TableCell>
                        <TableCell className="text-gray-300">{result.topSpeed}</TableCell>
                        <TableCell className="text-xl">{result.country}</TableCell>
                        <TableCell className="text-gray-300 text-sm">{result.team}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
