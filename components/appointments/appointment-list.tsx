"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/ui/status-badge"
import { useAppointments } from "@/hooks/use-appointments"
import { dateUtils } from "@/lib/date-utils"
import { SPECIALTIES, APPOINTMENT_STATUSES } from "@/lib/constants"
import { Plus, Calendar, Filter, ChevronLeft, ChevronRight } from "lucide-react"
import type { Specialty, AppointmentStatus } from "@/lib/types"

export function AppointmentList() {
  const [page, setPage] = useState(0)
  const [filters, setFilters] = useState<{
    specialty?: Specialty
    status?: AppointmentStatus
    date?: string
  }>({})

  const { data: appointmentsData, isLoading } = useAppointments(page, 10, filters)

  const updateFilter = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value === "all" ? undefined : value,
    }))
    setPage(0) // Reset to first page when filtering
  }

  const totalPages = appointmentsData?.totalPages || 0
  const appointments = appointmentsData?.content || []

  const getSpecialtyLabel = (specialty: Specialty) => {
    return SPECIALTIES.find((s) => s.value === specialty)?.label || specialty
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Agenda de Citas</h1>
          <p className="text-muted-foreground">Gestiona las citas médicas</p>
        </div>
        <Button asChild>
          <Link href="/citas/nuevo">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Cita
          </Link>
        </Button>
      </div>

      <Card className="clinical-card">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Calendar className="mr-2 h-5 w-5" />
            Lista de Citas
          </CardTitle>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filters.specialty || "all"} onValueChange={(value) => updateFilter("specialty", value)}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Especialidad" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las especialidades</SelectItem>
                  {SPECIALTIES.map((specialty) => (
                    <SelectItem key={specialty.value} value={specialty.value}>
                      {specialty.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Select value={filters.status || "all"} onValueChange={(value) => updateFilter("status", value)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                {APPOINTMENT_STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Input
              type="date"
              value={filters.date || ""}
              onChange={(e) => updateFilter("date", e.target.value)}
              className="w-40"
            />
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Médico</TableHead>
                      <TableHead>Especialidad</TableHead>
                      <TableHead>Fecha y Hora</TableHead>
                      <TableHead>Estado</TableHead>
                      <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No se encontraron citas
                        </TableCell>
                      </TableRow>
                    ) : (
                      appointments.map((appointment) => (
                        <TableRow key={appointment.id}>
                          <TableCell className="font-medium">
                            {appointment.patient?.nombre} {appointment.patient?.apellido}
                          </TableCell>
                          <TableCell>
                            Dr. {appointment.doctor?.nombre} {appointment.doctor?.apellido}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">{getSpecialtyLabel(appointment.especialidad)}</Badge>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{dateUtils.formatDate(appointment.startAt)}</p>
                              <p className="text-sm text-muted-foreground">
                                {dateUtils.formatTime(appointment.startAt)} - {dateUtils.formatTime(appointment.endAt)}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={appointment.status} />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm" asChild>
                              <Link href={`/citas/${appointment.id}`}>Ver Detalle</Link>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-between space-x-2 py-4">
                  <div className="text-sm text-muted-foreground">
                    Página {page + 1} de {totalPages}
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" onClick={() => setPage(page - 1)} disabled={page === 0}>
                      <ChevronLeft className="h-4 w-4" />
                      Anterior
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setPage(page + 1)}
                      disabled={page >= totalPages - 1}
                    >
                      Siguiente
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
