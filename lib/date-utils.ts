const TIMEZONE = "America/Guayaquil"

export const dateUtils = {
  // Convert ISO string to local timezone
  toLocal: (isoString: string) => {
    return new Date(isoString)
  },

  // Convert local date to ISO string
  toISO: (date: string | Date) => {
    if (typeof date === "string") {
      return new Date(date).toISOString()
    }
    return date.toISOString()
  },

  // Format date for display (DD/MM/YYYY)
  formatDate: (date: string | Date, format = "DD/MM/YYYY") => {
    const d = typeof date === "string" ? new Date(date) : date
    const day = d.getDate().toString().padStart(2, "0")
    const month = (d.getMonth() + 1).toString().padStart(2, "0")
    const year = d.getFullYear()

    if (format === "DD/MM/YYYY") {
      return `${day}/${month}/${year}`
    }
    return d.toLocaleDateString("es-EC")
  },

  // Format time for display (HH:mm)
  formatTime: (date: string | Date, format = "HH:mm") => {
    const d = typeof date === "string" ? new Date(date) : date
    const hours = d.getHours().toString().padStart(2, "0")
    const minutes = d.getMinutes().toString().padStart(2, "0")
    return `${hours}:${minutes}`
  },

  // Format datetime for display
  formatDateTime: (date: string | Date, format = "DD/MM/YYYY HH:mm") => {
    const dateStr = dateUtils.formatDate(date, "DD/MM/YYYY")
    const timeStr = dateUtils.formatTime(date, "HH:mm")
    return `${dateStr} ${timeStr}`
  },

  // Get current date
  now: () => {
    return new Date()
  },

  // Check if date is today
  isToday: (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : date
    const today = new Date()
    return d.toDateString() === today.toDateString()
  },

  // Get start of day
  startOfDay: (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : new Date(date)
    d.setHours(0, 0, 0, 0)
    return d
  },

  // Get end of day
  endOfDay: (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : new Date(date)
    d.setHours(23, 59, 59, 999)
    return d
  },

  // Add days to date
  addDays: (date: string | Date, days: number) => {
    const d = typeof date === "string" ? new Date(date) : new Date(date)
    d.setDate(d.getDate() + days)
    return d
  },

  // Format for input fields (YYYY-MM-DD)
  formatForInput: (date: string | Date) => {
    const d = typeof date === "string" ? new Date(date) : date
    const year = d.getFullYear()
    const month = (d.getMonth() + 1).toString().padStart(2, "0")
    const day = d.getDate().toString().padStart(2, "0")
    return `${year}-${month}-${day}`
  },

  // Parse date from input format
  parseFromInput: (dateString: string) => {
    return new Date(dateString)
  },
}
