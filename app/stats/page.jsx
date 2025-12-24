"use client"

import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const standings = [
  { pos: 1, rider: "Marc Marquez", num: 93, points: 545, diff: "-", country: "🇪🇸" },
  { pos: 2, rider: "Alex Marquez", num: 73, points: 467, diff: "-78", country: "🇪🇸" },
  { pos: 3, rider: "Marco Bezzecchi", num: 72, points: 353, diff: "-192", country: "🇮🇹" },
  { pos: 4, rider: "Pedro Acosta", num: 37, points: 307, diff: "-238", country: "🇪🇸" },
  { pos: 5, rider: "Francesco Bagnaia", num: 63, points: 288, diff: "-257", country: "🇮🇹" },
  { pos: 6, rider: "Fabio Di Giannantonio", num: 49, points: 262, diff: "-283", country: "🇮🇹" },
  { pos: 7, rider: "Franco Morbidelli", num: 21, points: 231, diff: "-314", country: "🇮🇹" },
  { pos: 8, rider: "Fermin Aldeguer", num: 54, points: 214, diff: "-331", country: "🇪🇸" },
  { pos: 9, rider: "Fabio Quartararo", num: 20, points: 201, diff: "-344", country: "🇫🇷" },
  { pos: 10, rider: "Raul Fernandez", num: 25, points: 172, diff: "-373", country: "🇪🇸" },
]

const circuits = [
  "THA",
  "ARG",
  "AME",
  "QAT",
  "SPA",
  "FRA",
  "GBR",
  "ARA",
  "ITA",
  "NED",
  "GER",
  "CZE",
  "AUT",
  "HUN",
  "CAT",
  "RSM",
  "JPN",
  "INA",
  "AUS",
  "MAL",
]

export default function StatsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">
            Standings and Statistics for MotoGP, Moto2, Moto3, and MotoE
          </h1>

          <div className="flex flex-wrap gap-4 mb-8">
            <Select defaultValue="2025">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex gap-2">
              <Button variant="default" className="bg-cyan-600 hover:bg-cyan-700 text-black font-bold">
                MotoGP
              </Button>
              <Button variant="outline">Moto2</Button>
              <Button variant="outline">Moto3</Button>
              <Button variant="outline">MotoE</Button>
            </div>
          </div>

          <Tabs defaultValue="standings" className="mb-8">
            <TabsList className="grid w-max grid-cols-6 gap-2">
              <TabsTrigger value="standings">Standings</TabsTrigger>
              <TabsTrigger value="qualifying">Qualifying</TabsTrigger>
              <TabsTrigger value="form">Form</TabsTrigger>
              <TabsTrigger value="race-vs-sprint">Race vs Sprint</TabsTrigger>
              <TabsTrigger value="points-progression">Points Progression</TabsTrigger>
              <TabsTrigger value="points-per-round">Points per Round</TabsTrigger>
            </TabsList>

            <TabsContent value="standings" className="mt-6">
              <div className="mb-6 flex flex-wrap gap-2">
                {circuits.map((circuit) => (
                  <Button
                    key={circuit}
                    variant="outline"
                    size="sm"
                    className={circuit === "VAL" ? "bg-cyan-500 text-black hover:bg-cyan-600" : ""}
                  >
                    {circuit}
                  </Button>
                ))}
              </div>

              <Card className="bg-slate-900 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">2025 MotoGP Standings and Statistics</CardTitle>
                  <p className="text-sm text-gray-400 mt-2">
                    Up to Motul Grand Prix of the Valencian Community, 14 Nov - 16 Nov
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-slate-700">
                          <TableHead className="text-gray-300">P</TableHead>
                          <TableHead className="text-gray-300">Rider</TableHead>
                          <TableHead className="text-gray-300">#</TableHead>
                          <TableHead className="text-gray-300">Points</TableHead>
                          <TableHead className="text-gray-300">Def.</TableHead>
                          <TableHead className="text-gray-300">THA</TableHead>
                          <TableHead className="text-gray-300">ARG</TableHead>
                          <TableHead className="text-gray-300">AME</TableHead>
                          <TableHead className="text-gray-300">QAT</TableHead>
                          <TableHead className="text-gray-300">SPA</TableHead>
                          <TableHead className="text-gray-300">FRA</TableHead>
                          <TableHead className="text-gray-300">GBR</TableHead>
                          <TableHead className="text-gray-300">ARA</TableHead>
                          <TableHead className="text-gray-300">ITA</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {standings.map((standing) => (
                          <TableRow key={standing.pos} className="border-slate-700">
                            <TableCell className="text-white font-bold">{standing.pos}</TableCell>
                            <TableCell className="text-white">{standing.rider}</TableCell>
                            <TableCell>
                              <span className="bg-gradient-to-r from-purple-600 to-purple-500 text-white px-2 py-1 rounded font-bold text-sm">
                                {standing.num}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className="bg-red-600 text-white px-3 py-1 rounded font-bold">
                                {standing.points}
                              </span>
                            </TableCell>
                            <TableCell className="text-gray-300">{standing.diff}</TableCell>
                            <TableCell className="bg-yellow-400/20 text-yellow-300 text-center font-bold">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">2</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                            <TableCell className="text-gray-400">1</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="qualifying" className="mt-6">
              <div className="text-center py-8 text-gray-400">Qualifying stats - coming soon</div>
            </TabsContent>

            <TabsContent value="form" className="mt-6">
              <div className="text-center py-8 text-gray-400">Form stats - coming soon</div>
            </TabsContent>

            <TabsContent value="race-vs-sprint" className="mt-6">
              <div className="text-center py-8 text-gray-400">Race vs Sprint - coming soon</div>
            </TabsContent>

            <TabsContent value="points-progression" className="mt-6">
              <div className="text-center py-8 text-gray-400">Points progression - coming soon</div>
            </TabsContent>

            <TabsContent value="points-per-round" className="mt-6">
              <div className="text-center py-8 text-gray-400">Points per round - coming soon</div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
