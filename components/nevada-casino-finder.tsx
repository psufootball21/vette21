"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MapPin, Phone, Globe, DollarSign, Spade, TrendingUp } from "lucide-react"
import {
  nevadaCasinos,
  getCasinosWithMinBet,
  getCasinosWithGoodBlackjackRules,
  searchNevadaCasinos,
  getBlackjackStatistics,
  type NevadaCasino,
} from "../data/nevada-casinos-detailed"

export default function NevadaCasinoFinder() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")
  const [maxMinBet, setMaxMinBet] = useState<string>("all")

  const filteredCasinos = useMemo(() => {
    let results: NevadaCasino[] = []

    if (searchQuery) {
      results = searchNevadaCasinos(searchQuery)
    } else {
      results = nevadaCasinos
    }

    if (selectedCity !== "all") {
      results = results.filter((casino) => casino.city === selectedCity)
    }

    if (selectedType !== "all") {
      results = results.filter((casino) => casino.type === selectedType)
    }

    if (maxMinBet !== "all") {
      const maxBet = Number.parseInt(maxMinBet)
      results = results.filter(
        (casino) =>
          casino.blackjack.available && casino.blackjack.minBet !== undefined && casino.blackjack.minBet <= maxBet,
      )
    }

    return results
  }, [searchQuery, selectedCity, selectedType, maxMinBet])

  const cities = [...new Set(nevadaCasinos.map((casino) => casino.city))].sort()
  const types: NevadaCasino["type"][] = ["Strip", "Downtown", "Local", "Tribal", "Small Town"]
  const statistics = getBlackjackStatistics()

  const getTypeColor = (type: NevadaCasino["type"]) => {
    switch (type) {
      case "Strip":
        return "bg-red-100 text-red-800"
      case "Downtown":
        return "bg-blue-100 text-blue-800"
      case "Local":
        return "bg-green-100 text-green-800"
      case "Tribal":
        return "bg-purple-100 text-purple-800"
      case "Small Town":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPayoutColor = (payout: string) => {
    switch (payout) {
      case "3:2":
        return "bg-green-100 text-green-800"
      case "6:5":
        return "bg-yellow-100 text-yellow-800"
      case "1:1":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">Nevada Casino & Blackjack Directory</h1>
        <p className="text-muted-foreground text-lg">
          Complete guide to {nevadaCasinos.length} Nevada casinos with detailed blackjack information
        </p>
      </div>

      <Tabs defaultValue="search" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="search">Casino Search</TabsTrigger>
          <TabsTrigger value="stats">Blackjack Statistics</TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search casinos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={maxMinBet} onValueChange={setMaxMinBet}>
              <SelectTrigger>
                <SelectValue placeholder="Max Min Bet" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Min Bet</SelectItem>
                <SelectItem value="5">$5 or less</SelectItem>
                <SelectItem value="10">$10 or less</SelectItem>
                <SelectItem value="15">$15 or less</SelectItem>
                <SelectItem value="25">$25 or less</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCasinos.map((casino, index) => (
              <Card key={`${casino.name}-${index}`} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg leading-tight">{casino.name}</CardTitle>
                    <Badge className={getTypeColor(casino.type)} variant="secondary">
                      {casino.type}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {casino.address}, {casino.city}
                    </span>
                  </div>

                  {casino.phone && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{casino.phone}</span>
                    </div>
                  )}

                  {casino.website && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Globe className="h-4 w-4" />
                      <span className="truncate">{casino.website}</span>
                    </div>
                  )}

                  {casino.blackjack.available ? (
                    <div className="border-t pt-3 space-y-2">
                      <div className="flex items-center gap-2">
                        <Spade className="h-4 w-4" />
                        <span className="font-semibold">Blackjack Available</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Min Bet:</span>
                          <span className="ml-1 font-medium">${casino.blackjack.minBet || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Max Bet:</span>
                          <span className="ml-1 font-medium">
                            ${casino.blackjack.maxBet?.toLocaleString() || "N/A"}
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Tables:</span>
                          <span className="ml-1 font-medium">{casino.blackjack.tableCount || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Decks:</span>
                          <span className="ml-1 font-medium">{casino.blackjack.deckCount || "N/A"}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {casino.blackjack.blackjackPayout && (
                          <Badge className={getPayoutColor(casino.blackjack.blackjackPayout)} variant="secondary">
                            {casino.blackjack.blackjackPayout} BJ
                          </Badge>
                        )}
                        {casino.blackjack.surrender && <Badge variant="outline">Surrender</Badge>}
                        {casino.blackjack.doubleAfterSplit && <Badge variant="outline">DAS</Badge>}
                      </div>

                      {casino.blackjack.notes && (
                        <p className="text-xs text-muted-foreground italic">{casino.blackjack.notes}</p>
                      )}
                    </div>
                  ) : (
                    <div className="border-t pt-3">
                      <span className="text-sm text-muted-foreground">No blackjack available</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredCasinos.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No casinos found matching your criteria.</p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Casinos</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{statistics.totalCasinos}</div>
                <p className="text-xs text-muted-foreground">Across Nevada</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Blackjack Casinos</CardTitle>
                <Spade className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{statistics.blackjackCasinos}</div>
                <p className="text-xs text-muted-foreground">
                  {Math.round((statistics.blackjackCasinos / statistics.totalCasinos) * 100)}% of all casinos
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total BJ Tables</CardTitle>
                <Spade className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{statistics.totalBlackjackTables}</div>
                <p className="text-xs text-muted-foreground">Blackjack tables statewide</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Min Bet</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${statistics.averageMinBet}</div>
                <p className="text-xs text-muted-foreground">Average minimum bet</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Blackjack Payout Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(statistics.payoutDistribution).map(([payout, count]) => (
                  <div key={payout} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={getPayoutColor(payout)} variant="secondary">
                        {payout}
                      </Badge>
                      <span className="text-sm">Blackjack Payout</span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{count} casinos</div>
                      <div className="text-xs text-muted-foreground">
                        {Math.round((count / statistics.blackjackCasinos) * 100)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Best Blackjack Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {getCasinosWithGoodBlackjackRules()
                    .slice(0, 10)
                    .map((casino) => (
                      <div key={casino.name} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{casino.name}</span>
                        <Badge className="bg-green-100 text-green-800" variant="secondary">
                          3:2 + Surrender
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Low Minimum Bet ($5 or less)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {getCasinosWithMinBet(5)
                    .slice(0, 10)
                    .map((casino) => (
                      <div key={casino.name} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{casino.name}</span>
                        <Badge variant="outline">${casino.blackjack.minBet} min</Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
