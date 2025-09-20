"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Database, 
  FileSpreadsheet, 
  Cloud, 
  Plus, 
  CheckCircle, 
  AlertCircle,
  Settings
} from "lucide-react"

interface DataSource {
  id: string
  name: string
  type: "google-sheets" | "excel" | "notion" | "airtable" | "postgres" | "mysql"
  status: "connected" | "disconnected" | "error"
  lastSync?: Date
  description: string
  icon: React.ReactNode
}

const dataSources: DataSource[] = [
  {
    id: "1",
    name: "Sales Data Sheet",
    type: "google-sheets",
    status: "connected",
    lastSync: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    description: "Q4 2024 sales data with product categories",
    icon: <FileSpreadsheet className="h-5 w-5" />
  },
  {
    id: "2", 
    name: "Customer Database",
    type: "postgres",
    status: "connected",
    lastSync: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    description: "Customer information and purchase history",
    icon: <Database className="h-5 w-5" />
  },
  {
    id: "3",
    name: "Marketing Campaigns",
    type: "notion",
    status: "disconnected",
    description: "Campaign performance and metrics",
    icon: <Cloud className="h-5 w-5" />
  }
]

const availableSources = [
  { type: "google-sheets", name: "Google Sheets", icon: <FileSpreadsheet className="h-4 w-4" /> },
  { type: "excel", name: "Excel Online", icon: <FileSpreadsheet className="h-4 w-4" /> },
  { type: "notion", name: "Notion", icon: <Cloud className="h-4 w-4" /> },
  { type: "airtable", name: "Airtable", icon: <Database className="h-4 w-4" /> },
  { type: "postgres", name: "PostgreSQL", icon: <Database className="h-4 w-4" /> },
  { type: "mysql", name: "MySQL", icon: <Database className="h-4 w-4" /> }
]

export function DataSources() {
  const [sources, setSources] = useState<DataSource[]>(dataSources)
  const [showAddSource, setShowAddSource] = useState(false)

  const getStatusColor = (status: DataSource["status"]) => {
    switch (status) {
      case "connected":
        return "text-green-600"
      case "disconnected":
        return "text-gray-500"
      case "error":
        return "text-red-600"
      default:
        return "text-gray-500"
    }
  }

  const getStatusIcon = (status: DataSource["status"]) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "disconnected":
        return <AlertCircle className="h-4 w-4 text-gray-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const formatLastSync = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Data Sources</h2>
        <Button onClick={() => setShowAddSource(!showAddSource)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Source
        </Button>
      </div>

      {/* Add New Source */}
      {showAddSource && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Connect New Data Source</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {availableSources.map((source) => (
                <Button
                  key={source.type}
                  variant="outline"
                  className="h-20 flex flex-col gap-2"
                  onClick={() => {
                    // Handle source connection
                    console.log(`Connecting to ${source.name}`)
                  }}
                >
                  {source.icon}
                  <span className="text-sm">{source.name}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Connected Sources */}
      <div className="grid gap-4">
        {sources.map((source) => (
          <Card key={source.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-muted">
                    {source.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold">{source.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {source.description}
                    </p>
                    {source.lastSync && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Last synced: {formatLastSync(source.lastSync)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(source.status)}
                    <span className={`text-sm ${getStatusColor(source.status)}`}>
                      {source.status}
                    </span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {sources.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Database className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Data Sources Connected</h3>
            <p className="text-muted-foreground mb-4">
              Connect your first data source to start analyzing your data
            </p>
            <Button onClick={() => setShowAddSource(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Source
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
