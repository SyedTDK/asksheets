"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  LayoutDashboard, 
  MessageSquare, 
  Database, 
  History, 
  Settings,
  Bot,
  BarChart3,
  FileText
} from "lucide-react"

interface NavItem {
  name: string
  href: string
  icon: React.ReactNode
  badge?: string
}

const navigation: NavItem[] = [
  {
    name: "Dashboard",
    href: "/",
    icon: <LayoutDashboard className="h-4 w-4" />
  },
  {
    name: "Chat",
    href: "/chat",
    icon: <MessageSquare className="h-4 w-4" />
  },
  {
    name: "Data Sources",
    href: "/sources",
    icon: <Database className="h-4 w-4" />
  },
  {
    name: "Query History",
    href: "/history",
    icon: <History className="h-4 w-4" />
  },
  {
    name: "Reports",
    href: "/reports",
    icon: <FileText className="h-4 w-4" />
  },
  {
    name: "Analytics",
    href: "/analytics",
    icon: <BarChart3 className="h-4 w-4" />
  }
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <div className="flex h-16 items-center justify-between px-6 border-b bg-background">
      {/* Logo */}
      <div className="flex items-center gap-3">

        <div>
          <h1 className="text-xl font-bold">AskSheets</h1>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className="flex items-center gap-2"
              >
                {item.icon}
                {item.name}
                {item.badge && (
                  <Badge variant="secondary" className="ml-1">
                    {item.badge}
                  </Badge>
                )}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* User Actions */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4" />
        </Button>
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-sm font-medium">U</span>
        </div>
      </div>
    </div>
  )
}
