import * as React from "react"
import { cn } from "@/lib/utils"

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "tile"
  size?: "sm" | "md" | "lg" | "xl"
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  loading?: boolean
}

export default function Button({
  variant = "default",
  size = "md",
  leftIcon,
  rightIcon,
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  
  const base =
    "inline-flex active:scale-95 items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none"

  const variants = {
    default: "bg-primary text-white hover:opacity-90",
    outline: "border border-gray-300 hover:bg-gray-100",
    ghost: "hover:bg-gray-100",
    tile: "flex flex-col p-10  font-semibold items-center justify-center bg-gray-100 hover:bg-gray-200  rounded-xl text-gray-500",
  }

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
    xl: "h-16 px-8 text-lg",
  }

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-5 w-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {leftIcon && <span>{leftIcon}</span>}
          {children}
          {rightIcon && <span>{rightIcon}</span>}
        </>
      )}
    </button>
  )
}