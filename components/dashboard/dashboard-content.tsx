"use client"

import { StatsCards } from "./stats-cards"
import { QuickActions } from "./quick-actions"
import { UpcomingAppointments } from "./upcoming-appointments"
import { TodaySummary } from "./today-summary"

export function DashboardContent() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Resumen del sistema clínico</p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <QuickActions />
        </div>
        <div>
          <TodaySummary />
        </div>
      </div>

      <UpcomingAppointments />
    </div>
  )
}
