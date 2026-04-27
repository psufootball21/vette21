"use client"

import { useState } from "react"
import { Menu, BookOpen, TrendingUp, DollarSign, Map, Eye, TestTube, BarChart3, SettingsIcon, Home, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import HomeDashboard from "@/components/home-dashboard"
import BlackjackSimulator from "@/components/blackjack-simulator"
import CardCountingTrainer from "@/components/card-counting-trainer"
import StrategyChartsLibrary from "@/components/strategy-charts-library"
import APTestOut from "@/components/ap-test-out"
import APBettingSoftware from "@/components/ap-betting-software"
import CasinoDatabase from "@/components/casino-database"
import CasinoIntelligenceNetwork from "@/components/casino-intelligence-network"
import LiveSurveillance from "@/components/live-surveillance"
import SessionTracker from "@/components/session-tracker"
import Settings from "@/components/settings"
import BlackjackFlashcards from "@/components/blackjack-flashcards"
import RealtimeIntelligenceAgent from "@/components/realtime-intelligence-agent"

export default function BlackjackPro() {
  const [activeTab, setActiveTab] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { id: "home", label: "Home Dashboard", icon: Home },
    { id: "simulator", label: "Interactive Simulator", icon: BookOpen },
    { id: "flashcards", label: "Flashcard Drills", icon: BookOpen },
    { id: "trainer", label: "Card Counting Trainer", icon: TrendingUp },
    { id: "charts", label: "Strategy Charts", icon: BarChart3 },
    { id: "testout", label: "AP Test Out", icon: TestTube },
    { id: "betting", label: "AP Betting Software", icon: DollarSign },
    { id: "database", label: "Casino Database", icon: Map },
    { id: "intelligence", label: "Casino Intelligence", icon: Eye },
    { id: "realtime-agent", label: "Real-Time Agent", icon: Radio },
    { id: "surveillance", label: "Live Surveillance", icon: Eye },
    { id: "session", label: "Session Tracker", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeDashboard />
      case "simulator":
        return <BlackjackSimulator />
      case "flashcards":
        return <BlackjackFlashcards />
      case "trainer":
        return <CardCountingTrainer />
      case "charts":
        return <StrategyChartsLibrary />
      case "testout":
        return <APTestOut />
      case "betting":
        return <APBettingSoftware />
      case "database":
        return <CasinoDatabase />
      case "intelligence":
        return <CasinoIntelligenceNetwork />
      case "realtime-agent":
        return <RealtimeIntelligenceAgent />
      case "surveillance":
        return <LiveSurveillance />
      case "session":
        return <SessionTracker />
      case "settings":
        return <Settings />
      default:
        return <HomeDashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/90 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white hover:bg-slate-100 text-slate-900 font-bold text-lg border-2 border-slate-300"
                >
                  <Menu className="h-6 w-6 mr-2" />
                  Menu
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 bg-white dark:bg-slate-800 p-0">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Menu</h2>
                </div>
                <nav className="p-4">
                  <div className="space-y-2">
                    {menuItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Button
                          key={item.id}
                          variant={activeTab === item.id ? "default" : "ghost"}
                          className={`w-full justify-start font-bold ${
                            activeTab === item.id
                              ? "bg-blue-600 text-white hover:bg-blue-700"
                              : "text-slate-900 dark:text-white hover:bg-blue-50 dark:hover:bg-slate-700"
                          }`}
                          onClick={() => {
                            setActiveTab(item.id)
                            setIsMenuOpen(false)
                          }}
                        >
                          <Icon className="mr-3 h-5 w-5" />
                          {item.label}
                        </Button>
                      )
                    })}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
            <h1 className="text-2xl md:text-3xl font-bold text-white">AP Blackjack Pro Training Suite</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">{renderContent()}</main>

      {/* Footer */}
      <footer className="bg-slate-900/90 backdrop-blur-sm border-t border-slate-700 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-slate-400">
          <p>© 2025 AP Blackjack Pro Training Suite - Professional Advantage Play Tools</p>
        </div>
      </footer>
    </div>
  )
}
