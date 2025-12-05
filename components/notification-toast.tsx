"use client"

import { useEffect, useState } from "react"
import { X, CheckCircle, AlertCircle, Info } from "lucide-react"

export interface Toast {
  id: string
  type: "success" | "error" | "info" | "warning"
  title: string
  message: string
  duration?: number
}

interface ToastContainerProps {
  toasts: Toast[]
  onRemove: (id: string) => void
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={() => onRemove(toast.id)} />
      ))}
    </div>
  )
}

interface ToastProps {
  toast: Toast
  onClose: () => void
}

function Toast({ toast, onClose }: ToastProps) {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    if (toast.duration) {
      const timer = setTimeout(() => {
        setIsClosing(true)
        setTimeout(onClose, 300)
      }, toast.duration)
      return () => clearTimeout(timer)
    }
  }, [toast.duration, onClose])

  const getStyles = () => {
    const baseStyles = "bg-card border border-border rounded-lg p-4 shadow-lg flex gap-4 items-start transition-all"
    const typeStyles = {
      success: "bg-green-50 border-green-200",
      error: "bg-red-50 border-red-200",
      warning: "bg-yellow-50 border-yellow-200",
      info: "bg-blue-50 border-blue-200",
    }
    const closingStyles = isClosing ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
    return `${baseStyles} ${typeStyles[toast.type]} ${closingStyles}`
  }

  const getIcon = () => {
    const iconMap = {
      success: <CheckCircle className="w-5 h-5 text-green-600" />,
      error: <AlertCircle className="w-5 h-5 text-red-600" />,
      warning: <AlertCircle className="w-5 h-5 text-yellow-600" />,
      info: <Info className="w-5 h-5 text-blue-600" />,
    }
    return iconMap[toast.type]
  }

  const getTextColor = () => {
    const colorMap = {
      success: "text-green-900",
      error: "text-red-900",
      warning: "text-yellow-900",
      info: "text-blue-900",
    }
    return colorMap[toast.type]
  }

  return (
    <div className={getStyles()}>
      <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>
      <div className="flex-1">
        <p className={`font-semibold text-sm ${getTextColor()}`}>{toast.title}</p>
        <p className={`text-sm mt-1 ${getTextColor()} opacity-90`}>{toast.message}</p>
      </div>
      <button onClick={onClose} className={`flex-shrink-0 ${getTextColor()} hover:opacity-70 transition-opacity`}>
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
