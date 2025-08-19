import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  className?: string
  size?: "sm" | "md" | "lg"
  text?: string
}

export function LoadingSpinner({ className, size = "md", text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  }

  return (
    <div className="flex items-center justify-center space-x-2" role="status" aria-live="polite">
      <div
        className={cn("animate-spin rounded-full border-2 border-muted border-t-primary", sizeClasses[size], className)}
        aria-hidden="true"
      />
      {text && <span className="text-sm text-muted-foreground">{text}</span>}
      <span className="sr-only">Cargando...</span>
    </div>
  )
}
