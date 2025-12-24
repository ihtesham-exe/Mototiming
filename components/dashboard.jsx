"use client"

import { UpcomingEvent } from "@/components/upcoming-event"
import { Leaderboard } from "@/components/leaderboard"
import { TimingResults } from "@/components/timing-results"
import { useState, useEffect } from "react"

export function Dashboard() {
  const [timeLeft, setTimeLeft] = useState({
    days: 99,
    hours: 6,
    minutes: 37,
    seconds: 54,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev
        seconds -= 1
        if (seconds < 0) {
          seconds = 59
          minutes -= 1
          if (minutes < 0) {
            minutes = 59
            hours -= 1
            if (hours < 0) {
              hours = 23
              days -= 1
            }
          }
        }
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <UpcomingEvent timeLeft={timeLeft} />
        </div>
        <div>
          <Leaderboard />
        </div>
      </div>
      <TimingResults />
    </div>
  )
}
