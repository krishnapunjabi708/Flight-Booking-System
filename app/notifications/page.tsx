"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, AlertCircle, Info, Mail, Trash2, CheckCheck } from "lucide-react"

interface Notification {
  id: string
  type: "success" | "error" | "info" | "warning"
  title: string
  message: string
  timestamp: Date
  isRead: boolean
  category: "booking" | "payment" | "system"
  actionText?: string
  actionUrl?: string
}

const SAMPLE_NOTIFICATIONS: Notification[] = [
  {
    id: "1",
    type: "success",
    title: "Booking Confirmed",
    message: "Your flight SA-2024 from New York to Los Angeles on Dec 20, 2025 has been confirmed. PNR: ABC123XYZ",
    timestamp: new Date(Date.now() - 3600000),
    isRead: false,
    category: "booking",
    actionText: "View Booking",
    actionUrl: "/bookings",
  },
  {
    id: "2",
    type: "success",
    title: "Payment Successful",
    message: "Payment of $490.00 has been processed successfully for your booking.",
    timestamp: new Date(Date.now() - 7200000),
    isRead: false,
    category: "payment",
    actionText: "View Receipt",
    actionUrl: "/payments",
  },
  {
    id: "3",
    type: "info",
    title: "Check-in Available",
    message: "Online check-in is now available for your flight SA-2024. Check in 24 hours before departure.",
    timestamp: new Date(Date.now() - 86400000),
    isRead: true,
    category: "booking",
    actionText: "Check In",
    actionUrl: "/check-in",
  },
  {
    id: "4",
    type: "warning",
    title: "Flight Delay Notice",
    message: "Your flight CJ-5678 to Paris has been delayed by 2 hours. New departure time: 16:30.",
    timestamp: new Date(Date.now() - 172800000),
    isRead: true,
    category: "booking",
  },
  {
    id: "5",
    type: "info",
    title: "New Feature: Flight Alerts",
    message: "Set up price alerts for your favorite routes and get notified when fares drop.",
    timestamp: new Date(Date.now() - 259200000),
    isRead: true,
    category: "system",
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(SAMPLE_NOTIFICATIONS)
  const [activeTab, setActiveTab] = useState("all")

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "all") return true
    if (activeTab === "unread") return !n.isRead
    return n.category === activeTab
  })

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })))
  }

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case "error":
        return <AlertCircle className="w-6 h-6 text-red-600" />
      case "warning":
        return <AlertCircle className="w-6 h-6 text-yellow-600" />
      default:
        return <Info className="w-6 h-6 text-blue-600" />
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Notifications</h1>
            <p className="text-muted-foreground">
              {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button
              onClick={handleMarkAllAsRead}
              variant="outline"
              className="border-border flex items-center gap-2 bg-transparent"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </Button>
          )}
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="border-b border-border bg-transparent p-0">
            <TabsTrigger value="all" className="border-b-2 border-b-transparent data-[state=active]:border-b-primary">
              All
            </TabsTrigger>
            <TabsTrigger
              value="unread"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Unread{" "}
              {unreadCount > 0 && (
                <span className="ml-2 bg-accent text-accent-foreground text-xs px-2 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="booking"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Bookings
            </TabsTrigger>
            <TabsTrigger
              value="payment"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              Payments
            </TabsTrigger>
            <TabsTrigger
              value="system"
              className="border-b-2 border-b-transparent data-[state=active]:border-b-primary"
            >
              System
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredNotifications.length === 0 ? (
              <Card className="bg-card border border-border p-12 text-center">
                <Mail className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground mb-4">No notifications</p>
                <p className="text-sm text-muted-foreground">
                  {activeTab === "unread" ? "All caught up!" : "New notifications will appear here"}
                </p>
              </Card>
            ) : (
              filteredNotifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`border transition-all ${
                    notification.isRead ? "bg-card border-border" : "bg-primary/5 border-primary"
                  }`}
                >
                  <div className="p-6 flex gap-4">
                    <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-semibold text-lg">{notification.title}</h3>
                        {!notification.isRead && (
                          <button
                            onClick={() => handleMarkAsRead(notification.id)}
                            className="text-xs font-semibold text-primary hover:underline whitespace-nowrap"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                      <p className="text-muted-foreground mb-3">{notification.message}</p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">{formatTime(notification.timestamp)}</p>
                        <div className="flex items-center gap-2">
                          {notification.actionText && (
                            <a href={notification.actionUrl || "#"}>
                              <Button size="sm" variant="outline" className="border-border bg-transparent">
                                {notification.actionText}
                              </Button>
                            </a>
                          )}
                          <button
                            onClick={() => handleDelete(notification.id)}
                            className="p-1 hover:bg-muted rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </main>
  )
}
