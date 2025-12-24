"use client"

import { Sidebar } from "@/components/sidebar"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search } from "lucide-react"

const riders = [
  {
    id: 1,
    name: "Pedro Acosta",
    number: 37,
    country: "🇪🇸 Spain",
    team: "Red Bull KTM Factory Racing",
    birthDate: "25/05/2004 (21)",
    height: "171cm / 5'7\"",
    weight: "63kg / 138lbs",
    bgColor: "bg-orange-500",
    image: "/pedro-acosta-motogp-rider.jpg",
  },
  {
    id: 2,
    name: "Fermin Aldeguer",
    number: 54,
    country: "🇪🇸 Spain",
    team: "BK8 Gresini Racing MotoGP",
    birthDate: "05/04/2005 (20)",
    height: "181cm / 5'11\"",
    weight: "69kg / 152lbs",
    bgColor: "bg-blue-500",
    image: "/fermin-aldeguer-motogp-rider.jpg",
  },
  {
    id: 3,
    name: "Francesco Bagnaia",
    number: 63,
    country: "🇮🇹 Italy",
    team: "Ducati Lenovo Team",
    birthDate: "25/01/1997 (28)",
    height: "183cm / 6'0\"",
    weight: "68kg / 150lbs",
    bgColor: "bg-red-600",
    image: "/francesco-bagnaia-motogp-rider.jpg",
  },
  {
    id: 4,
    name: "Marco Bezzecchi",
    number: 72,
    country: "🇮🇹 Italy",
    team: "Aprilia Racing",
    birthDate: "25/01/1999 (26)",
    height: "173cm / 5'8\"",
    weight: "65kg / 143lbs",
    bgColor: "bg-purple-600",
    image: "/marco-bezzecchi-motogp-rider.jpg",
  },
  {
    id: 5,
    name: "Raul Fernandez",
    number: 25,
    country: "🇪🇸 Spain",
    team: "Trackhouse MotoGP Team",
    birthDate: "25/07/2001 (24)",
    height: "180cm / 5'11\"",
    weight: "67kg / 148lbs",
    bgColor: "bg-green-600",
    image: "/raul-fernandez-motogp-rider.jpg",
  },
  {
    id: 6,
    name: "Alex Marquez",
    number: 73,
    country: "🇪🇸 Spain",
    team: "BK8 Gresini Racing MotoGP",
    birthDate: "25/04/1999 (26)",
    height: "181cm / 5'11\"",
    weight: "69kg / 152lbs",
    bgColor: "bg-yellow-600",
    image: "/alex-marquez-motogp-rider.jpg",
  },
]

export default function RidersPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-7xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">MotoGP Riders 2026</h1>

          <div className="relative mb-12">
            <Search className="absolute left-4 top-3 text-gray-400" size={20} />
            <Input
              placeholder="Search by name, team, or constructor..."
              className="pl-12 bg-slate-800 border-slate-700 text-white placeholder-gray-500 text-lg py-6"
            />
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">Official Riders</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {riders.map((rider) => (
              <Card key={rider.id} className={`${rider.bgColor} border-0 overflow-hidden`}>
                <CardContent className="p-0 flex">
                  <div className="w-1/2 aspect-square">
                    <img
                      src={rider.image || "/placeholder.svg"}
                      alt={rider.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-1/2 p-6 bg-black/20 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-bold text-white text-balance">{rider.name}</h3>
                      <p className="text-white mt-2">{rider.country}</p>
                      <p className="text-white font-semibold mt-2">{rider.team}</p>
                    </div>
                    <div className="space-y-2 text-sm text-white/90">
                      <p>
                        <strong>DATE OF BIRTH</strong>
                      </p>
                      <p>{rider.birthDate}</p>
                      <p className="mt-3">
                        <strong>HEIGHT</strong>
                      </p>
                      <p>{rider.height}</p>
                      <p className="mt-3">
                        <strong>WEIGHT</strong>
                      </p>
                      <p>{rider.weight}</p>
                    </div>
                    <div className="text-5xl font-bold text-white/40 mt-4">{rider.number}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
