"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart3, 
  TrendingUp, 
  Database, 
  Clock,
  Users,
  DollarSign,
  Activity,
  AlertTriangle
} from "lucide-react"

interface Metric {
  title: string
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
  icon: React.ReactNode
}

interface RecentActivity {
  id: string
  type: "query" | "connection" | "report"
  description: string
  timestamp: Date
  status: "success" | "warning" | "error"
}

const metrics: Metric[] = [
  {
    title: "Total Data Sources",
    value: "12",
    change: "+2 this week",
    changeType: "positive",
    icon: <Database className="h-4 w-4" />
  },
  {
    title: "Queries Processed",
    value: "1,247",
    change: "+15% from last month",
    changeType: "positive",
    icon: <BarChart3 className="h-4 w-4" />
  },
  {
    title: "Active Users",
    value: "8",
    change: "2 new this week",
    changeType: "positive",
    icon: <Users className="h-4 w-4" />
  },
  {
    title: "Avg Response Time",
    value: "2.3s",
    change: "-0.5s improvement",
    changeType: "positive",
    icon: <Clock className="h-4 w-4" />
  }
]

const recentActivities: RecentActivity[] = [
  {
    id: "1",
    type: "query",
    description: "Sales trend analysis completed",
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    status: "success"
  },
  {
    id: "2",
    type: "connection",
    description: "Google Sheets connection established",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: "success"
  },
  {
    id: "3",
    type: "report",
    description: "Q4 report generated and shared",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    status: "success"
  },
  {
    id: "4",
    type: "query",
    description: "Customer analysis failed - data source unavailable",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: "error"
  }
]

export function Dashboard() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d")

  const getChangeColor = (changeType: Metric["changeType"]) => {
    switch (changeType) {
      case "positive":
        return "text-green-600"
      case "negative":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusIcon = (status: RecentActivity["status"]) => {
    switch (status) {
      case "success":
        return <Activity className="h-4 w-4 text-green-600" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <Activity className="h-4 w-4 text-gray-600" />
    }
  }

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(minutes / 60)
    
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your data.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={selectedTimeRange === "7d" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedTimeRange("7d")}
          >
            7 days
          </Button>
          <Button
            variant={selectedTimeRange === "30d" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedTimeRange("30d")}
          >
            30 days
          </Button>
          <Button
            variant={selectedTimeRange === "90d" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedTimeRange("90d")}
          >
            90 days
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {metric.title}
                  </p>
                  <p className="text-2xl font-bold">{metric.value}</p>
                  <p className={`text-sm ${getChangeColor(metric.changeType)}`}>
                    {metric.change}
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-primary/10">
                  {metric.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getStatusIcon(activity.status)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{activity.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatTimestamp(activity.timestamp)}
                    </p>
                  </div>
                  <Badge
                    variant={
                      activity.status === "success"
                        ? "default"
                        : activity.status === "warning"
                        ? "secondary"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button className="h-20 flex flex-col gap-2">
                <BarChart3 className="h-6 w-6" />
                <span className="text-sm">New Analysis</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <Database className="h-6 w-6" />
                <span className="text-sm">Add Data Source</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <TrendingUp className="h-6 w-6" />
                <span className="text-sm">View Reports</span>
              </Button>
              <Button variant="outline" className="h-20 flex flex-col gap-2">
                <Users className="h-6 w-6" />
                <span className="text-sm">Team Settings</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Data Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">12</div>
              <div className="text-sm text-muted-foreground">Connected Sources</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2.4M</div>
              <div className="text-sm text-muted-foreground">Total Records</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">98.5%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
