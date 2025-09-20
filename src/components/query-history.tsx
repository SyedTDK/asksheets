"use client"

import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  History, 
  Search, 
  Download, 
  Share2, 
  Calendar,
  BarChart3,
  FileText,
  Database
} from "lucide-react"

interface Query {
  id: string
  query: string
  timestamp: Date
  status: "completed" | "processing" | "failed"
  resultType: "chart" | "table" | "report" | "data"
  dataSource: string
  agents: string[]
}

const sampleQueries: Query[] = [
  {
    id: "1",
    query: "Show me sales trends by product category in the last 6 months",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: "completed",
    resultType: "chart",
    dataSource: "Sales Data Sheet",
    agents: ["Data Retriever", "Analyst", "Report Generator"]
  },
  {
    id: "2",
    query: "What are the top 10 customers by revenue this quarter?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    status: "completed",
    resultType: "table",
    dataSource: "Customer Database",
    agents: ["Data Retriever", "Analyst"]
  },
  {
    id: "3",
    query: "Generate a comprehensive sales report for Q4 2024",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    status: "completed",
    resultType: "report",
    dataSource: "Sales Data Sheet",
    agents: ["Data Retriever", "Analyst", "Report Generator"]
  },
  {
    id: "4",
    query: "Find customers with declining purchase frequency",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
    status: "processing",
    resultType: "data",
    dataSource: "Customer Database",
    agents: ["Data Retriever", "Analyst"]
  }
]

export function QueryHistory() {
  const [queries, setQueries] = useState<Query[]>(sampleQueries)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<Query["status"] | "all">("all")

  const filteredQueries = queries.filter(query => {
    const matchesSearch = query.query.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || query.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: Query["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "processing":
        return "bg-blue-100 text-blue-800"
      case "failed":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getResultTypeIcon = (type: Query["resultType"]) => {
    switch (type) {
      case "chart":
        return <BarChart3 className="h-4 w-4" />
      case "table":
        return <Database className="h-4 w-4" />
      case "report":
        return <FileText className="h-4 w-4" />
      case "data":
        return <Database className="h-4 w-4" />
      default:
        return <Database className="h-4 w-4" />
    }
  }

  const formatTimestamp = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Query History</h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search queries..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                All
              </Button>
              <Button
                variant={filterStatus === "completed" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("completed")}
              >
                Completed
              </Button>
              <Button
                variant={filterStatus === "processing" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("processing")}
              >
                Processing
              </Button>
              <Button
                variant={filterStatus === "failed" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("failed")}
              >
                Failed
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Query List */}
      <div className="space-y-4">
        {filteredQueries.map((query) => (
          <Card key={query.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-1 rounded bg-muted">
                      {getResultTypeIcon(query.resultType)}
                    </div>
                    <h3 className="font-medium">{query.query}</h3>
                    <Badge className={getStatusColor(query.status)}>
                      {query.status}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatTimestamp(query.timestamp)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Database className="h-3 w-3" />
                      {query.dataSource}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Agents:</span>
                    <div className="flex gap-1">
                      {query.agents.map((agent, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {agent}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredQueries.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No queries found</h3>
            <p className="text-muted-foreground">
              {searchTerm || filterStatus !== "all" 
                ? "Try adjusting your search or filter criteria"
                : "Start by asking a question in the chat to see your query history here"
              }
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
