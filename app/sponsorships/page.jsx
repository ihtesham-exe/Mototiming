"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const sponsorships = [
  { dates: "5 Feb - 7 Feb 2025", event: "Malaysia MotoGP Test", status: "Available" },
  { dates: "10 Feb - 16 Feb 2025", event: "Thailand MotoGP test", status: "Sold" },
  { dates: "17 Feb - 23 Feb 2025", event: "Spain Moto2 & Moto3 Test", status: "Sold" },
  { dates: "24 Feb - 2 Mar 2025", event: "Thai GP", status: "Sold" },
  { dates: "10 Mar - 16 Mar 2025", event: "Argentina GP", status: "Available" },
  { dates: "24 Mar - 30 Mar 2025", event: "Americas GP", status: "Available" },
  { dates: "7 Apr - 13 Apr 2025", event: "Qatar GP", status: "Available" },
  { dates: "21 Apr - 27 Sep 2025", event: "Spanish GP", status: "Available" },
  { dates: "5 May - 11 May 2025", event: "French GP", status: "Available" },
  { dates: "19 May - 25 May 2025", event: "British GP", status: "Available" },
  { dates: "2 Jun - 8 Jun 2025", event: "Aragon GP", status: "Available" },
  { dates: "16 Jun - 22 Jun 2025", event: "Italian GP", status: "Available" },
  { dates: "23 Jun - 29 Jun 2025", event: "Dutch GP", status: "Available" },
  { dates: "7 Jul - 13 Jul 2025", event: "German GP", status: "Available" },
]

export default function SponsorshipsPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Sponsor MotoTiming</h1>

          <div className="space-y-8">
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Race week sponsorships are available for MotoTiming. This allows you to promote your product or service
                to MotoTiming's audience of motorcycle and motorsport fanatics.
              </p>
              <p>Here's what your sponsorship gets:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Exclusivity: Every race week has a single sponsor.</li>
                <li>A display ad in the sidebar on every page of the website, linked to a URL.</li>
                <li>A prominent widget in the mobile version of the website, linked to a URL.</li>
              </ul>
            </div>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Our audience is growing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-300">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-lg">Typical page views on race day:</p>
                    <p className="text-xl text-cyan-400 font-bold">13,000–16,000</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold text-lg">Page views across a race week:</p>
                    <p className="text-xl text-cyan-400 font-bold">40,000–65,000</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-gray-300">Dates</TableHead>
                      <TableHead className="text-gray-300">Event</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sponsorships.map((sponsor, idx) => (
                      <TableRow key={idx} className="border-slate-700">
                        <TableCell className="text-gray-300">{sponsor.dates}</TableCell>
                        <TableCell className="text-white font-medium">{sponsor.event}</TableCell>
                        <TableCell>
                          <span
                            className={`px-3 py-1 rounded font-semibold text-sm ${
                              sponsor.status === "Available" ? "bg-cyan-500/20 text-cyan-400" : "text-gray-400 italic"
                            }`}
                          >
                            {sponsor.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
