"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, Calendar, Building } from "lucide-react"
import { casinosByState, searchCasinos, type Casino } from "../data/casinos-by-state"

export default function CasinoSearch() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedState, setSelectedState] = useState<string>("all")
  const [selectedType, setSelectedType] = useState<string>("all")

  const filteredCasinos = useMemo(() => {
    let results: Casino[] = []

    if (searchQuery) {
      results = searchCasinos(searchQuery)
    } else {
      results = Object.values(casinosByState).flat()
    }

    if (selectedState !== "all") {
      results = results.filter((casino) => casino.state === selectedState)
    }

    if (selectedType !== "all") {
      results = results.filter((casino) => casino.type === selectedType)
    }

    return results.filter((casino) => casino.name !== "No Casinos" && casino.name !== "No Commercial Casinos")
  }, [searchQuery, selectedState, selectedType])

  const states = Object.keys(casinosByState).sort()
  const types: Casino["type"][] = ["Commercial", "Tribal", "Riverboat", "Racetrack"]

  const getTypeColor = (type: Casino["type"]) => {
    switch (type) {
      case "Commercial":
        return "bg-blue-100 text-blue-800"
      case "Tribal":
        return "bg-green-100 text-green-800"
      case "Riverboat":
        return "bg-purple-100 text-purple-800"
      case "Racetrack":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Casino Directory</h1>
        <p className="text-muted-foreground">
          Search through {filteredCasinos.length} casinos across the United States
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search casinos by name, city, or state..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedState} onValueChange={setSelectedState}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Select State" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedType} onValueChange={setSelectedType}>
          <SelectTrigger className="w-full md:w-48">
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCasinos.map((casino, index) => (
          <Card key={`${casino.name}-${index}`} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <CardTitle className="text-lg leading-tight">{casino.name}</CardTitle>
                <Badge className={getTypeColor(casino.type)} variant="secondary">
                  {casino.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>
                  {casino.city}, {casino.state}
                </span>
              </div>
              {casino.established && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Established {casino.established}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Building className="h-4 w-4" />
                <span>{casino.type} Casino</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCasinos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No casinos found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
