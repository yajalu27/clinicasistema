import { cn } from "@/lib/utils"
import type { AppointmentStatus } from "@/lib/types"

interface StatusBadgeProps {
  status: AppointmentStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getStatusStyles = (status: AppointmentStatus) => {
    switch (status) {
      case "PROGRAMADO":
        return "status-programado"
      case "REPROGRAMADO":
        return "status-reprogramado"
      case "CANCELADO":
        return "status-cancelado"
      case "COMPLETADO":
        return "status-completado"
      default:
        return "status-programado"
    }
  }

  const getStatusLabel = (status: AppointmentStatus) => {
    switch (status) {
      case "PROGRAMADO":
        return "Programado"
      case "REPROGRAMADO":
        return "Reprogramado"
      case "CANCELADO":
        return "Cancelado"
      case "COMPLETADO":
        return "Completado"
      default:
        return status
    }
  }

  return <span className={cn("status-badge", getStatusStyles(status), className)}>{getStatusLabel(status)}</span>
}
