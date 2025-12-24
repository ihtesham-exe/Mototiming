"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function WatchLivePage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">How to Watch MotoGP for Free with a VPN</h1>

          <div className="space-y-8">
            <div className="text-gray-300 leading-relaxed">
              <p className="mb-4">
                You know the thrill of every corner, every overtake, every near miss. But if you don't have a
                subscription to an official broadcaster, it can be tough to watch races live. Unless you know where to
                look. The good news? Some countries offer free MotoGP coverage, and with a VPN, you can tune into these
                streams from anywhere.
              </p>
              <p className="mb-4">
                In this guide, you'll learn how to watch MotoGP for free using a VPN, find the best free broadcasters by
                country, and see which ones offer English commentary.
              </p>
              <p>
                If you use my NordVPN affiliate link, it helps support MotoTiming at no extra cost to you. It's like a
                donation, but you get something useful in return.
              </p>
            </div>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Why Use a VPN to Watch MotoGP?</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300 space-y-4">
                <p>
                  A Virtual Private Network (VPN) lets you spoof your location. This means you can access local websites
                  and content as if you were browsing from another country.
                </p>
                <p>
                  For MotoGP, that's a game-changer. Several countries broadcast the races live and for free, but only
                  to their local audiences. With a VPN, you can:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access free MotoGP streams from other countries</li>
                  <li>Get English-language commentary where available</li>
                  <li>Avoid pricey sports subscriptions</li>
                  <li>Watch safely and privately on any device</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Free-to-Air MotoGP Broadcasters by Country</CardTitle>
              </CardHeader>
              <CardContent className="text-gray-300">
                <p className="mb-4">
                  Here's a breakdown of broadcasters that offer free MotoGP coverage. We've also noted whether English
                  commentary is available.
                </p>
                <div className="bg-slate-800 p-4 rounded text-sm">
                  <p className="text-white font-semibold mb-2">More detailed broadcaster information coming soon...</p>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
              <p className="text-blue-300">
                <span className="font-semibold">Tip:</span> NordVPN has excellent server coverage in multiple countries
                with free MotoGP broadcasts.{" "}
                <a href="#" className="underline hover:no-underline">
                  Click here to get NordVPN
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
