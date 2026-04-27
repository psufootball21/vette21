"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Download, Search, BookOpen, Eye, Printer } from "lucide-react"
import { BasicStrategyChart } from "./strategy-charts/basic-strategy-chart"
import { DeviationsChart } from "./strategy-charts/deviations-chart"
import { BettingSpreadChart } from "./strategy-charts/betting-spreads-chart"
import { TrueCountConversionChart } from "./strategy-charts/true-count-conversion-chart"

interface Chart {
  id: string
  title: string
  category: string
  system: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  description: string
  component: React.ReactNode
}

export default function StrategyChartsLibrary() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState("all")
  const [viewingChart, setViewingChart] = useState<Chart | null>(null)

  const charts: Chart[] = [
    {
      id: "basic-strategy-6d",
      title: "Basic Strategy - 6 Deck",
      category: "Basic Strategy",
      system: "Basic",
      difficulty: "Beginner",
      description: "Standard basic strategy for 6-deck games with S17, DAS",
      component: <BasicStrategyChart deckCount={6} />,
    },
    {
      id: "basic-strategy-1d",
      title: "Basic Strategy - Single Deck",
      category: "Basic Strategy",
      system: "Basic",
      difficulty: "Beginner",
      description: "Basic strategy optimized for single deck games",
      component: <BasicStrategyChart deckCount={1} />,
    },
    {
      id: "hi-lo-basic",
      title: "Hi-Lo Basic Deviations",
      category: "Deviations",
      system: "Hi-Lo",
      difficulty: "Intermediate",
      description: "Top 18 Hi-Lo deviations for improved play",
      component: <DeviationsChart system="hi-lo" />,
    },
    {
      id: "hi-lo-advanced",
      title: "Hi-Lo Advanced Deviations",
      category: "Deviations",
      system: "Hi-Lo",
      difficulty: "Advanced",
      description: "Complete Hi-Lo deviation table with 100+ plays",
      component: <DeviationsChart system="hi-lo" />,
    },
    {
      id: "true-count-conversion",
      title: "True Count Conversion Chart",
      category: "Counting",
      system: "Hi-Lo",
      difficulty: "Intermediate",
      description: "Quick reference for running to true count conversion",
      component: <TrueCountConversionChart />,
    },
    {
      id: "betting-spreads",
      title: "Optimal Betting Spreads",
      category: "Betting",
      system: "Hi-Lo",
      difficulty: "Advanced",
      description: "Risk-adjusted betting spreads for various bankrolls",
      component: <BettingSpreadChart />,
    },
    {
      id: "hi-opt-1-basic",
      title: "Hi-Opt I Basic Strategy",
      category: "Advanced Systems",
      system: "Hi-Opt I",
      difficulty: "Advanced",
      description: "Hi-Opt I counting system with basic deviations",
      component: <DeviationsChart system="hi-opt-1" />,
    },
    {
      id: "wong-halves",
      title: "Wong Halves System",
      category: "Advanced Systems",
      system: "Wong Halves",
      difficulty: "Advanced",
      description: "Complete Wong Halves counting system reference",
      component: <DeviationsChart system="wong-halves" />,
    },
  ]

  const categories = ["all", ...Array.from(new Set(charts.map((chart) => chart.category)))]
  const difficulties = ["all", "Beginner", "Intermediate", "Advanced"]

  const filteredCharts = charts.filter((chart) => {
    const matchesSearch =
      chart.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chart.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || chart.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === "all" || chart.difficulty === selectedDifficulty

    return matchesSearch && matchesCategory && matchesDifficulty
  })

  const handleView = (chart: Chart) => {
    setViewingChart(chart)
  }

  const handleDownload = (chart: Chart) => {
    // In a real app, this would trigger a PDF download
    alert(`Downloading: ${chart.title}.pdf`)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Strategy Charts Library</h2>
        <p className="text-lg text-muted-foreground">Professional blackjack strategy charts and reference materials</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search charts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </option>
                ))}
              </select>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-3 py-2 border rounded-md"
              >
                {difficulties.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty === "all" ? "All Levels" : difficulty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCharts.map((chart) => (
          <Card key={chart.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{chart.title}</CardTitle>
                <Badge
                  variant={
                    chart.difficulty === "Beginner"
                      ? "secondary"
                      : chart.difficulty === "Intermediate"
                        ? "default"
                        : "destructive"
                  }
                >
                  {chart.difficulty}
                </Badge>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline">{chart.category}</Badge>
                <Badge variant="outline">{chart.system}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{chart.description}</p>
              <div className="flex gap-2">
                <Button onClick={() => handleView(chart)} className="flex-1">
                  <Eye className="h-4 w-4 mr-2" />
                  View
                </Button>
                <Button onClick={() => handleDownload(chart)} variant="outline" size="icon">
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCharts.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No charts found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
          </CardContent>
        </Card>
      )}

      {/* Chart Viewer Dialog */}
      <Dialog open={!!viewingChart} onOpenChange={() => setViewingChart(null)}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex justify-between items-start">
              <div>
                <DialogTitle className="text-2xl">{viewingChart?.title}</DialogTitle>
                <DialogDescription>{viewingChart?.description}</DialogDescription>
              </div>
              <div className="flex gap-2">
                <Button onClick={handlePrint} variant="outline" size="sm">
                  <Printer className="h-4 w-4 mr-2" />
                  Print
                </Button>
                <Button onClick={() => viewingChart && handleDownload(viewingChart)} variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </DialogHeader>
          <div className="mt-4">{viewingChart?.component}</div>
        </DialogContent>
      </Dialog>

      {/* Quick Access Tabs */}
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Strategy</TabsTrigger>
          <TabsTrigger value="counting">Counting Systems</TabsTrigger>
          <TabsTrigger value="deviations">Deviations</TabsTrigger>
          <TabsTrigger value="betting">Betting</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charts
              .filter((c) => c.category === "Basic Strategy")
              .map((chart) => (
                <Card
                  key={chart.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleView(chart)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{chart.title}</h4>
                        <p className="text-sm text-muted-foreground">{chart.description}</p>
                      </div>
                      <Eye className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="counting" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charts
              .filter((c) => c.category === "Counting" || c.category === "Advanced Systems")
              .map((chart) => (
                <Card
                  key={chart.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleView(chart)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{chart.title}</h4>
                        <p className="text-sm text-muted-foreground">{chart.description}</p>
                      </div>
                      <Eye className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="deviations" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charts
              .filter((c) => c.category === "Deviations")
              .map((chart) => (
                <Card
                  key={chart.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleView(chart)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{chart.title}</h4>
                        <p className="text-sm text-muted-foreground">{chart.description}</p>
                      </div>
                      <Eye className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="betting" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {charts
              .filter((c) => c.category === "Betting")
              .map((chart) => (
                <Card
                  key={chart.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleView(chart)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">{chart.title}</h4>
                        <p className="text-sm text-muted-foreground">{chart.description}</p>
                      </div>
                      <Eye className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
