import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Share2, Calendar, BarChart3, Database } from "lucide-react";

interface Report {
  id: string
  title: string
  description: string
  createdAt: Date
  type: "sales" | "customer" | "marketing" | "financial"
  status: "completed" | "generating" | "scheduled"
  dataSources: string[]
  size: string
}

const reports: Report[] = [
  {
    id: "1",
    title: "Q4 2024 Sales Performance Report",
    description: "Comprehensive analysis of sales trends, top products, and revenue insights",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    type: "sales",
    status: "completed",
    dataSources: ["Sales Data Sheet", "Customer Database"],
    size: "2.4 MB"
  },
  {
    id: "2",
    title: "Customer Segmentation Analysis",
    description: "Detailed breakdown of customer segments and purchasing patterns",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    type: "customer",
    status: "completed",
    dataSources: ["Customer Database", "Marketing Data"],
    size: "1.8 MB"
  },
  {
    id: "3",
    title: "Monthly Marketing ROI Report",
    description: "Marketing campaign performance and return on investment analysis",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
    type: "marketing",
    status: "generating",
    dataSources: ["Marketing Data", "Sales Data Sheet"],
    size: "Generating..."
  },
  {
    id: "4",
    title: "Financial Summary - December 2024",
    description: "Monthly financial overview with revenue, expenses, and profit analysis",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72),
    type: "financial",
    status: "scheduled",
    dataSources: ["Financial Database", "Sales Data Sheet"],
    size: "Scheduled"
  }
]

const getTypeColor = (type: Report["type"]) => {
  switch (type) {
    case "sales":
      return "bg-blue-100 text-blue-800"
    case "customer":
      return "bg-green-100 text-green-800"
    case "marketing":
      return "bg-purple-100 text-purple-800"
    case "financial":
      return "bg-orange-100 text-orange-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusColor = (status: Report["status"]) => {
  switch (status) {
    case "completed":
      return "bg-green-100 text-green-800"
    case "generating":
      return "bg-blue-100 text-blue-800"
    case "scheduled":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const formatDate = (date: Date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date)
}

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reports</h1>
          <p className="text-muted-foreground">
            View and manage your generated reports and analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Schedule Report
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate New Report
          </Button>
        </div>
      </div>

      {/* Reports Grid */}
      <div className="grid gap-6">
        {reports.map((report) => (
          <Card key={report.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{report.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {report.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDate(report.createdAt)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Database className="h-3 w-3" />
                      {report.dataSources.length} sources
                    </div>
                    <div className="flex items-center gap-1">
                      <BarChart3 className="h-3 w-3" />
                      {report.size}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge className={getTypeColor(report.type)}>
                      {report.type}
                    </Badge>
                    <Badge className={getStatusColor(report.status)}>
                      {report.status}
                    </Badge>
                    <div className="text-xs text-muted-foreground">
                      Sources: {report.dataSources.join(", ")}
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

      {reports.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No reports yet</h3>
            <p className="text-muted-foreground mb-4">
              Generate your first report by asking a question in the chat
            </p>
            <Button>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
