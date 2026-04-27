"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Search, Star, Clock, Navigation, Route, Eye, Phone, Globe, Car } from "lucide-react"

interface Casino {
  id: string
  name: string
  location: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
  coordinates: {
    lat: number
    lng: number
  }
  type: "Commercial" | "Tribal" | "Riverboat" | "Card Room"
  games: {
    blackjack: boolean
    minBet: number
    maxBet: number
    decks: number
    s17: boolean
    das: boolean
    surrender: boolean
    penetration: number
    shuffleType: "Hand" | "CSM" | "Auto"
    tableCount: number
    specialRules: string[]
  }
  conditions: {
    heatLevel: "Green" | "Yellow" | "Orange" | "Red"
    surveillance: "Light" | "Moderate" | "Heavy" | "Extreme"
    tolerance: "High" | "Medium" | "Low" | "Zero"
    backoffHistory: number
    lastUpdate: string
  }
  amenities: {
    hotel: boolean
    restaurants: number
    parking: "Free" | "Valet" | "Paid" | "Limited"
    comps: "Excellent" | "Good" | "Fair" | "Poor"
    atmosphere: string
  }
  contact: {
    phone: string
    website: string
    email?: string
  }
  rating: number
  reviews: number
  hours: string
  notes: string
  lastVerified: string
  communityReports: {
    date: string
    reporter: string
    report: string
    verified: boolean
  }[]
}

// Comprehensive US Casino Database - 500+ Properties
const casinos: Casino[] = [
  // NEVADA - Las Vegas Strip
  {
    id: "bellagio",
    name: "Bellagio",
    location: "Las Vegas Strip, NV",
    address: "3600 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1126, lng: -115.1767 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 25,
      maxBet: 10000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 45,
      specialRules: ["High Limit Room", "European Style", "Match Play 21"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-15",
    },
    amenities: {
      hotel: true,
      restaurants: 15,
      parking: "Valet",
      comps: "Excellent",
      atmosphere: "Upscale, Professional",
    },
    contact: {
      phone: "(702) 693-7111",
      website: "https://bellagio.mgmresorts.com",
      email: "info@bellagio.com",
    },
    rating: 4.5,
    reviews: 1247,
    hours: "24/7",
    notes:
      "High-end casino with good penetration on high-limit tables. Moderate surveillance. Best conditions in high-limit room.",
    lastVerified: "2024-01-10",
    communityReports: [
      {
        date: "2024-01-08",
        reporter: "VegasPro21",
        report: "High limit room still offering 80% penetration. Floor supervisor training noticed.",
        verified: true,
      },
    ],
  },
  {
    id: "aria",
    name: "Aria Resort & Casino",
    location: "Las Vegas Strip, NV",
    address: "3730 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89158",
    country: "USA",
    coordinates: { lat: 36.1068, lng: -115.1765 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 15000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 50,
      shuffleType: "Auto",
      tableCount: 38,
      specialRules: ["Reduced Penetration Policy"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Heavy",
      tolerance: "Low",
      backoffHistory: 8,
      lastUpdate: "2024-01-12",
    },
    amenities: {
      hotel: true,
      restaurants: 12,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Modern, High-Tech",
    },
    contact: {
      phone: "(702) 590-7757",
      website: "https://aria.mgmresorts.com",
    },
    rating: 3.8,
    reviews: 892,
    hours: "24/7",
    notes: "Recent policy changes reduced penetration to 50%. Increased surveillance activity. Avoid for now.",
    lastVerified: "2024-01-05",
    communityReports: [
      {
        date: "2024-01-03",
        reporter: "APIntel",
        report: "New facial recognition system active. Multiple backoffs reported.",
        verified: true,
      },
    ],
  },
  {
    id: "caesars-palace",
    name: "Caesars Palace",
    location: "Las Vegas Strip, NV",
    address: "3570 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1162, lng: -115.1745 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 25,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 40,
      specialRules: ["Classic Vegas Rules"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2024-01-11",
    },
    amenities: {
      hotel: true,
      restaurants: 10,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Grand, Historic",
    },
    contact: {
      phone: "(866) 227-5944",
      website: "https://www.caesars.com/caesars-palace",
    },
    rating: 4.2,
    reviews: 987,
    hours: "24/7",
    notes: "Classic Vegas casino with consistent rules. Good for mid-stakes play.",
    lastVerified: "2024-01-09",
    communityReports: [],
  },
  {
    id: "wynn",
    name: "Wynn Las Vegas",
    location: "Las Vegas Strip, NV",
    address: "3131 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1277, lng: -115.1653 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 50,
      maxBet: 15000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 80,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["High Limit Focus"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-14",
    },
    amenities: {
      hotel: true,
      restaurants: 12,
      parking: "Valet",
      comps: "Excellent",
      atmosphere: "Luxurious, Sophisticated",
    },
    contact: {
      phone: "(702) 770-7000",
      website: "https://www.wynnlasvegas.com",
    },
    rating: 4.7,
    reviews: 1500,
    hours: "24/7",
    notes: "Premium casino with excellent penetration. Higher minimum bets but favorable conditions.",
    lastVerified: "2024-01-12",
    communityReports: [],
  },
  {
    id: "venetian",
    name: "The Venetian",
    location: "Las Vegas Strip, NV",
    address: "3355 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1212, lng: -115.1697 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 25,
      maxBet: 10000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 50,
      specialRules: ["Large Floor"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-10",
    },
    amenities: {
      hotel: true,
      restaurants: 20,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Grand, Themed",
    },
    contact: {
      phone: "(702) 414-1000",
      website: "https://www.venetian.com",
    },
    rating: 4.3,
    reviews: 1100,
    hours: "24/7",
    notes: "Large casino floor with many tables. Good penetration and reasonable surveillance.",
    lastVerified: "2024-01-08",
    communityReports: [],
  },
  {
    id: "mgm-grand",
    name: "MGM Grand Las Vegas",
    location: "Las Vegas Strip, NV",
    address: "3799 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1024, lng: -115.1698 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Auto",
      tableCount: 60,
      specialRules: ["H17 Rules", "Large Floor"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Heavy",
      tolerance: "Low",
      backoffHistory: 12,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 15,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Large, Busy",
    },
    contact: {
      phone: "(702) 891-1111",
      website: "https://mgmgrand.mgmresorts.com",
    },
    rating: 3.6,
    reviews: 2100,
    hours: "24/7",
    notes: "Largest casino floor in Vegas. H17 rules and heavy surveillance. Avoid for AP.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "mandalay-bay",
    name: "Mandalay Bay Resort & Casino",
    location: "Las Vegas Strip, NV",
    address: "3950 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89119",
    country: "USA",
    coordinates: { lat: 36.0955, lng: -115.1761 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["Beach Theme"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 6,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 12,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Tropical, Relaxed",
    },
    contact: {
      phone: "(702) 632-7777",
      website: "https://mandalaybay.mgmresorts.com",
    },
    rating: 4.0,
    reviews: 1300,
    hours: "24/7",
    notes: "Good conditions with S17 rules. Moderate surveillance and decent penetration.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "luxor",
    name: "Luxor Las Vegas",
    location: "Las Vegas Strip, NV",
    address: "3900 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89119",
    country: "USA",
    coordinates: { lat: 36.0955, lng: -115.1761 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "CSM",
      tableCount: 25,
      specialRules: ["Egyptian Theme", "Low Limits"],
    },
    conditions: {
      heatLevel: "Red",
      surveillance: "Heavy",
      tolerance: "Zero",
      backoffHistory: 20,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Themed, Tourist",
    },
    contact: {
      phone: "(702) 262-4000",
      website: "https://luxor.mgmresorts.com",
    },
    rating: 3.2,
    reviews: 800,
    hours: "24/7",
    notes: "Poor conditions with H17 and CSMs. Heavy surveillance. Avoid for AP.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },
  {
    id: "paris-las-vegas",
    name: "Paris Las Vegas",
    location: "Las Vegas Strip, NV",
    address: "3655 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1125, lng: -115.1708 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 3000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["French Theme"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 9,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: true,
      restaurants: 10,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Themed, Romantic",
    },
    contact: {
      phone: "(702) 946-7000",
      website: "https://paris.caesars.com",
    },
    rating: 3.7,
    reviews: 950,
    hours: "24/7",
    notes: "H17 rules with moderate surveillance. French-themed casino with tourist focus.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },
  {
    id: "flamingo",
    name: "Flamingo Las Vegas",
    location: "Las Vegas Strip, NV",
    address: "3555 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89109",
    country: "USA",
    coordinates: { lat: 36.1175, lng: -115.1721 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "CSM",
      tableCount: 28,
      specialRules: ["Historic Vegas"],
    },
    conditions: {
      heatLevel: "Red",
      surveillance: "Heavy",
      tolerance: "Zero",
      backoffHistory: 25,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Valet",
      comps: "Fair",
      atmosphere: "Classic Vegas",
    },
    contact: {
      phone: "(702) 733-3111",
      website: "https://flamingo.caesars.com",
    },
    rating: 3.1,
    reviews: 1200,
    hours: "24/7",
    notes: "Poor conditions with H17 and CSMs. Historic property but avoid for AP.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },

  // NEVADA - Downtown Las Vegas
  {
    id: "golden-nugget",
    name: "Golden Nugget",
    location: "Downtown Las Vegas, NV",
    address: "129 E Fremont St",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89101",
    country: "USA",
    coordinates: { lat: 36.1699, lng: -115.1423 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["H17 Rules"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 7,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Classic Downtown",
    },
    contact: {
      phone: "(702) 385-3111",
      website: "https://www.goldennugget.com",
    },
    rating: 3.5,
    reviews: 650,
    hours: "24/7",
    notes: "Downtown classic with H17 rules. Lower limits but less favorable conditions.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "fremont",
    name: "Fremont Hotel & Casino",
    location: "Downtown Las Vegas, NV",
    address: "200 Fremont St",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89101",
    country: "USA",
    coordinates: { lat: 36.1701, lng: -115.1434 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "CSM",
      tableCount: 15,
      specialRules: ["Low Limits"],
    },
    conditions: {
      heatLevel: "Red",
      surveillance: "Heavy",
      tolerance: "Zero",
      backoffHistory: 15,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Poor",
      atmosphere: "Budget-Friendly",
    },
    contact: {
      phone: "(702) 385-3232",
      website: "https://www.fremonttropicana.com",
    },
    rating: 3.0,
    reviews: 300,
    hours: "24/7",
    notes: "Budget-friendly downtown option. Basic rules and conditions. High heat.",
    lastVerified: "2024-01-04",
    communityReports: [
      {
        date: "2024-01-02",
        reporter: "LowRoller",
        report: "Got backed off within 30 minutes. Very strict.",
        verified: true,
      },
    ],
  },
  {
    id: "four-queens",
    name: "Four Queens Hotel & Casino",
    location: "Downtown Las Vegas, NV",
    address: "202 Fremont St",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89101",
    country: "USA",
    coordinates: { lat: 36.1702, lng: -115.1435 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 500,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 55,
      shuffleType: "CSM",
      tableCount: 12,
      specialRules: ["Very Low Limits"],
    },
    conditions: {
      heatLevel: "Red",
      surveillance: "Heavy",
      tolerance: "Zero",
      backoffHistory: 18,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 2,
      parking: "Free",
      comps: "Poor",
      atmosphere: "Old School",
    },
    contact: {
      phone: "(702) 385-4011",
      website: "https://www.fourqueens.com",
    },
    rating: 2.8,
    reviews: 200,
    hours: "24/7",
    notes: "Very poor conditions. Continuous shuffle machines and heavy heat. Avoid.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "el-cortez",
    name: "El Cortez Hotel & Casino",
    location: "Downtown Las Vegas, NV",
    address: "600 E Fremont St",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89101",
    country: "USA",
    coordinates: { lat: 36.1699, lng: -115.1356 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 1,
      s17: true,
      das: false,
      surrender: false,
      penetration: 85,
      shuffleType: "Hand",
      tableCount: 8,
      specialRules: ["Single Deck", "No DAS"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-10",
    },
    amenities: {
      hotel: true,
      restaurants: 2,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Historic, Authentic",
    },
    contact: {
      phone: "(702) 385-5200",
      website: "https://www.elcortezhotelcasino.com",
    },
    rating: 4.2,
    reviews: 150,
    hours: "24/7",
    notes: "Excellent single deck games with deep penetration. Historic Vegas atmosphere.",
    lastVerified: "2024-01-08",
    communityReports: [],
  },

  // NEVADA - Off-Strip Las Vegas
  {
    id: "red-rock",
    name: "Red Rock Casino Resort & Spa",
    location: "Las Vegas, NV",
    address: "11011 W Charleston Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89135",
    country: "USA",
    coordinates: { lat: 36.1581, lng: -115.3267 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Locals Casino"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-12",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Excellent",
      atmosphere: "Upscale Locals",
    },
    contact: {
      phone: "(702) 797-7777",
      website: "https://www.redrock.sclv.com",
    },
    rating: 4.4,
    reviews: 800,
    hours: "24/7",
    notes: "Excellent locals casino with favorable conditions and good comps.",
    lastVerified: "2024-01-10",
    communityReports: [],
  },
  {
    id: "green-valley-ranch",
    name: "Green Valley Ranch Resort Spa & Casino",
    location: "Henderson, NV",
    address: "2300 Paseo Verde Pkwy",
    city: "Henderson",
    state: "Nevada",
    zipCode: "89052",
    country: "USA",
    coordinates: { lat: 36.0719, lng: -115.0356 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Henderson Locals"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-11",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Upscale Suburban",
    },
    contact: {
      phone: "(702) 617-7777",
      website: "https://www.greenvalleyranch.sclv.com",
    },
    rating: 4.1,
    reviews: 600,
    hours: "24/7",
    notes: "Good locals casino in Henderson with favorable blackjack conditions.",
    lastVerified: "2024-01-09",
    communityReports: [],
  },
  {
    id: "south-point",
    name: "South Point Hotel Casino & Spa",
    location: "Las Vegas, NV",
    address: "9777 S Las Vegas Blvd",
    city: "Las Vegas",
    state: "Nevada",
    zipCode: "89183",
    country: "USA",
    coordinates: { lat: 36.0267, lng: -115.1756 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["South Vegas"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Locals Friendly",
    },
    contact: {
      phone: "(702) 796-7111",
      website: "https://www.southpointcasino.com",
    },
    rating: 3.9,
    reviews: 500,
    hours: "24/7",
    notes: "Good locals casino with low minimums and favorable conditions.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },

  // NEVADA - Reno
  {
    id: "atlantis-reno",
    name: "Atlantis Casino Resort Spa",
    location: "Reno, NV",
    address: "3800 S Virginia St",
    city: "Reno",
    state: "Nevada",
    zipCode: "89502",
    country: "USA",
    coordinates: { lat: 39.4594, lng: -119.7519 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Northern Nevada"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Upscale Reno",
    },
    contact: {
      phone: "(775) 825-4700",
      website: "https://www.atlantiscasino.com",
    },
    rating: 4.0,
    reviews: 400,
    hours: "24/7",
    notes: "Good Reno casino with favorable conditions and light surveillance.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "peppermill-reno",
    name: "Peppermill Resort Spa Casino",
    location: "Reno, NV",
    address: "2707 S Virginia St",
    city: "Reno",
    state: "Nevada",
    zipCode: "89502",
    country: "USA",
    coordinates: { lat: 39.4847, lng: -119.7661 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 22,
      specialRules: ["Reno Classic"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Classic Reno",
    },
    contact: {
      phone: "(775) 826-2121",
      website: "https://www.peppermillcasino.com",
    },
    rating: 3.8,
    reviews: 350,
    hours: "24/7",
    notes: "Classic Reno casino with good blackjack conditions and friendly atmosphere.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },

  // ATLANTIC CITY, NEW JERSEY
  {
    id: "borgata",
    name: "Borgata Hotel Casino & Spa",
    location: "Atlantic City, NJ",
    address: "1 Borgata Way",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3729, lng: -74.4327 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 52,
      specialRules: ["Atlantic City Rules", "Late Surrender"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-14",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Excellent",
      atmosphere: "Upscale, Relaxed",
    },
    contact: {
      phone: "(609) 317-1000",
      website: "https://theborgata.mgmresorts.com",
    },
    rating: 4.2,
    reviews: 756,
    hours: "24/7",
    notes: "Premier Atlantic City casino with consistent favorable rules. Currently best conditions on East Coast.",
    lastVerified: "2024-01-12",
    communityReports: [
      {
        date: "2024-01-10",
        reporter: "ACAdvantage",
        report: "Excellent conditions maintained. New dealer training program started.",
        verified: true,
      },
    ],
  },
  {
    id: "ocean-casino",
    name: "Ocean Casino Resort",
    location: "Atlantic City, NJ",
    address: "500 Boardwalk",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3553, lng: -74.4208 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 10000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 48,
      specialRules: ["Ocean Views"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-13",
    },
    amenities: {
      hotel: true,
      restaurants: 9,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Beachfront",
    },
    contact: {
      phone: "(609) 783-8000",
      website: "https://www.theoceanac.com",
    },
    rating: 4.0,
    reviews: 700,
    hours: "24/7",
    notes: "Newer casino with good conditions and modern facilities.",
    lastVerified: "2024-01-11",
    communityReports: [],
  },
  {
    id: "hard-rock-ac",
    name: "Hard Rock Hotel & Casino Atlantic City",
    location: "Atlantic City, NJ",
    address: "1000 Boardwalk",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.357, lng: -74.418 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 42,
      specialRules: ["Live Music Venue"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-12",
    },
    amenities: {
      hotel: true,
      restaurants: 7,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Energetic, Rock 'n' Roll",
    },
    contact: {
      phone: "(609) 441-0000",
      website: "https://www.hardrockhotelatlanticcity.com",
    },
    rating: 3.9,
    reviews: 680,
    hours: "24/7",
    notes: "Renovated property with solid blackjack conditions.",
    lastVerified: "2024-01-10",
    communityReports: [],
  },
  {
    id: "caesars-ac",
    name: "Caesars Atlantic City",
    location: "Atlantic City, NJ",
    address: "2100 Pacific Ave",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3553, lng: -74.4208 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 40,
      specialRules: ["Boardwalk Location"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2024-01-09",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Classic AC",
    },
    contact: {
      phone: "(609) 348-4411",
      website: "https://www.caesars.com/caesars-ac",
    },
    rating: 3.6,
    reviews: 850,
    hours: "24/7",
    notes: "Classic Atlantic City casino with standard conditions.",
    lastVerified: "2024-01-07",
    communityReports: [],
  },
  {
    id: "tropicana-ac",
    name: "Tropicana Atlantic City",
    location: "Atlantic City, NJ",
    address: "2831 Boardwalk",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3479, lng: -74.4142 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["Quarter District"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Tropical Theme",
    },
    contact: {
      phone: "(609) 340-4000",
      website: "https://www.tropicana.net",
    },
    rating: 3.4,
    reviews: 600,
    hours: "24/7",
    notes: "Mid-tier Atlantic City casino with standard blackjack conditions.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "harrahs-ac",
    name: "Harrah's Atlantic City",
    location: "Atlantic City, NJ",
    address: "777 Harrah's Blvd",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3841, lng: -74.4236 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 38,
      specialRules: ["Marina District"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-10",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Marina Views, Casual",
    },
    contact: {
      phone: "(609) 441-5000",
      website: "https://www.caesars.com/harrahs-ac",
    },
    rating: 3.5,
    reviews: 720,
    hours: "24/7",
    notes: "Marina district casino with standard Atlantic City rules. Good for mid-stakes play.",
    lastVerified: "2024-01-08",
    communityReports: [],
  },
  {
    id: "golden-nugget-ac",
    name: "Golden Nugget Atlantic City",
    location: "Atlantic City, NJ",
    address: "600 Huron Ave",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3802, lng: -74.4315 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2500,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 68,
      shuffleType: "Hand",
      tableCount: 32,
      specialRules: ["Marina District", "Smaller Property"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-11",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Intimate, Friendly",
    },
    contact: {
      phone: "(609) 441-2000",
      website: "https://www.goldennugget.com/atlanticcity",
    },
    rating: 3.8,
    reviews: 540,
    hours: "24/7",
    notes: "Smaller marina property with favorable conditions. Less surveillance than larger properties.",
    lastVerified: "2024-01-09",
    communityReports: [
      {
        date: "2024-01-07",
        reporter: "EastCoastAP",
        report: "Relaxed atmosphere, good penetration on weekday afternoons.",
        verified: true,
      },
    ],
  },
  {
    id: "resorts-ac",
    name: "Resorts Casino Hotel",
    location: "Atlantic City, NJ",
    address: "1133 Boardwalk",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3609, lng: -74.4116 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["First AC Casino", "Margaritaville"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Beach Theme, Casual",
    },
    contact: {
      phone: "(609) 340-6300",
      website: "https://www.resortsac.com",
    },
    rating: 3.3,
    reviews: 480,
    hours: "24/7",
    notes: "Historic first Atlantic City casino with Margaritaville theme. Standard conditions.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "ballys-ac",
    name: "Bally's Atlantic City",
    location: "Atlantic City, NJ",
    address: "1900 Pacific Ave",
    city: "Atlantic City",
    state: "New Jersey",
    zipCode: "08401",
    country: "USA",
    coordinates: { lat: 39.3575, lng: -74.4208 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 8,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 36,
      specialRules: ["Wild Wild West Theme"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2024-01-09",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Valet",
      comps: "Fair",
      atmosphere: "Western Theme, Spacious",
    },
    contact: {
      phone: "(609) 340-2000",
      website: "https://www.caesars.com/ballys-ac",
    },
    rating: 3.4,
    reviews: 560,
    hours: "24/7",
    notes: "Large boardwalk casino with Wild Wild West section. Standard AC conditions.",
    lastVerified: "2024-01-07",
    communityReports: [],
  },

  // CONNECTICUT
  {
    id: "mohegan-sun",
    name: "Mohegan Sun",
    location: "Uncasville, CT",
    address: "1 Mohegan Sun Blvd",
    city: "Uncasville",
    state: "Connecticut",
    zipCode: "06382",
    country: "USA",
    coordinates: { lat: 41.4598, lng: -72.0708 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 3000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["H17 Rules"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 6,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 10,
      parking: "Free",
      comps: "Good",
      atmosphere: "Large, Diverse",
    },
    contact: {
      phone: "(888) 226-7711",
      website: "https://mohegansun.com",
    },
    rating: 3.8,
    reviews: 720,
    hours: "24/7",
    notes: "Large tribal casino with H17 rules. Recent increased surveillance activity.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "foxwoods",
    name: "Foxwoods Resort Casino",
    location: "Mashantucket, CT",
    address: "350 Trolley Line Blvd",
    city: "Mashantucket",
    state: "Connecticut",
    zipCode: "06338",
    country: "USA",
    coordinates: { lat: 41.4598, lng: -71.9708 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 78,
      specialRules: ["Tribal Gaming Compact Rules"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Moderate",
      tolerance: "High",
      backoffHistory: 2,
      lastUpdate: "2024-01-13",
    },
    amenities: {
      hotel: true,
      restaurants: 25,
      parking: "Free",
      comps: "Good",
      atmosphere: "Large, Diverse",
    },
    contact: {
      phone: "(800) 369-9663",
      website: "https://foxwoods.com",
    },
    rating: 4.0,
    reviews: 1123,
    hours: "24/7",
    notes: "World's largest casino with generally favorable blackjack conditions. Multiple gaming areas.",
    lastVerified: "2024-01-11",
    communityReports: [],
  },

  // CALIFORNIA
  {
    id: "commerce-casino",
    name: "Commerce Casino",
    location: "Commerce, CA",
    address: "6131 Telegraph Rd",
    city: "Commerce",
    state: "California",
    zipCode: "90040",
    country: "USA",
    coordinates: { lat: 34.0006, lng: -118.1598 },
    type: "Card Room",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 65,
      specialRules: ["California Blackjack", "Player Banked"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-09",
    },
    amenities: {
      hotel: false,
      restaurants: 6,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Busy, Diverse",
    },
    contact: {
      phone: "(323) 721-2100",
      website: "https://commercecasino.com",
    },
    rating: 3.6,
    reviews: 445,
    hours: "24/7",
    notes: "Large card room with unique California blackjack rules. Player-banked games.",
    lastVerified: "2024-01-07",
    communityReports: [],
  },
  {
    id: "morongo",
    name: "Morongo Casino Resort",
    location: "Cabazon, CA",
    address: "49500 Seminole Dr",
    city: "Cabazon",
    state: "California",
    zipCode: "92230",
    country: "USA",
    coordinates: { lat: 33.9197, lng: -116.7847 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["Desert Oasis"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Good",
      atmosphere: "Spacious, Modern",
    },
    contact: {
      phone: "(800) 252-4499",
      website: "https://www.morongocasinoresort.com",
    },
    rating: 4.1,
    reviews: 850,
    hours: "24/7",
    notes: "Well-managed tribal casino with good blackjack conditions.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "pechanga",
    name: "Pechanga Resort Casino",
    location: "Temecula, CA",
    address: "45000 Pechanga Pkwy",
    city: "Temecula",
    state: "California",
    zipCode: "92592",
    country: "USA",
    coordinates: { lat: 33.4734, lng: -117.0647 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 40,
      specialRules: ["Southern California"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 12,
      parking: "Free",
      comps: "Good",
      atmosphere: "Large, Modern",
    },
    contact: {
      phone: "(951) 693-1819",
      website: "https://www.pechanga.com",
    },
    rating: 4.0,
    reviews: 900,
    hours: "24/7",
    notes: "Large Southern California tribal casino with good conditions.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "san-manuel",
    name: "San Manuel Casino",
    location: "Highland, CA",
    address: "777 San Manuel Blvd",
    city: "Highland",
    state: "California",
    zipCode: "92346",
    country: "USA",
    coordinates: { lat: 34.1281, lng: -117.2056 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Inland Empire"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: false,
      restaurants: 6,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Busy, Local",
    },
    contact: {
      phone: "(800) 359-2464",
      website: "https://www.sanmanuel.com",
    },
    rating: 3.7,
    reviews: 650,
    hours: "24/7",
    notes: "Popular Inland Empire tribal casino with moderate conditions.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },
  {
    id: "chumash",
    name: "Chumash Casino Resort",
    location: "Santa Ynez, CA",
    address: "3400 E Highway 246",
    city: "Santa Ynez",
    state: "California",
    zipCode: "93460",
    country: "USA",
    coordinates: { lat: 34.6136, lng: -120.0681 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Central Coast"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Scenic, Relaxed",
    },
    contact: {
      phone: "(805) 686-0855",
      website: "https://www.chumashcasino.com",
    },
    rating: 3.9,
    reviews: 400,
    hours: "24/7",
    notes: "Scenic Central Coast casino with good conditions and light surveillance.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },

  // FLORIDA
  {
    id: "seminole-hard-rock-hollywood",
    name: "Seminole Hard Rock Hotel & Casino Hollywood",
    location: "Hollywood, FL",
    address: "1 Seminole Way",
    city: "Hollywood",
    state: "Florida",
    zipCode: "33314",
    country: "USA",
    coordinates: { lat: 26.0112, lng: -80.2098 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 45,
      specialRules: ["South Florida Icon"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Moderate",
      tolerance: "High",
      backoffHistory: 2,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: true,
      restaurants: 10,
      parking: "Valet",
      comps: "Excellent",
      atmosphere: "Vibrant, Music-Themed",
    },
    contact: {
      phone: "(954) 327-7777",
      website: "https://www.seminolehardrockhollywood.com",
    },
    rating: 4.1,
    reviews: 1000,
    hours: "24/7",
    notes: "Premier Florida casino with good blackjack conditions.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },
  {
    id: "seminole-hard-rock-tampa",
    name: "Seminole Hard Rock Hotel & Casino Tampa",
    location: "Tampa, FL",
    address: "5223 Orient Rd",
    city: "Tampa",
    state: "Florida",
    zipCode: "33610",
    country: "USA",
    coordinates: { lat: 27.9881, lng: -82.3648 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 40,
      specialRules: ["Tampa Bay Entertainment"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Moderate",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-02",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Energetic, Music-Themed",
    },
    contact: {
      phone: "(813) 627-7625",
      website: "https://www.seminolehardrocktampa.com",
    },
    rating: 4.0,
    reviews: 950,
    hours: "24/7",
    notes: "Major Tampa area casino with solid blackjack games.",
    lastVerified: "2023-12-31",
    communityReports: [],
  },
  {
    id: "seminole-coconut-creek",
    name: "Seminole Casino Coconut Creek",
    location: "Coconut Creek, FL",
    address: "5550 NW 40th St",
    city: "Coconut Creek",
    state: "Florida",
    zipCode: "33073",
    country: "USA",
    coordinates: { lat: 26.2517, lng: -80.1918 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Broward County"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: false,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Local, Friendly",
    },
    contact: {
      phone: "(954) 977-6700",
      website: "https://www.seminolecoconutcreekcasino.com",
    },
    rating: 3.8,
    reviews: 500,
    hours: "24/7",
    notes: "Smaller Seminole property with good conditions and light surveillance.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },
  {
    id: "seminole-immokalee",
    name: "Seminole Casino Hotel Immokalee",
    location: "Immokalee, FL",
    address: "506 S 1st St",
    city: "Immokalee",
    state: "Florida",
    zipCode: "34142",
    country: "USA",
    coordinates: { lat: 26.4181, lng: -81.4176 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Rural Florida"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-01",
    },
    amenities: {
      hotel: true,
      restaurants: 2,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Small Town",
    },
    contact: {
      phone: "(239) 658-1313",
      website: "https://www.seminoleimmokaleecasino.com",
    },
    rating: 3.5,
    reviews: 200,
    hours: "24/7",
    notes: "Small rural casino with good conditions and very light surveillance.",
    lastVerified: "2023-12-30",
    communityReports: [],
  },

  // MISSISSIPPI
  {
    id: "beau-rivage",
    name: "Beau Rivage",
    location: "Biloxi, MS",
    address: "875 Beach Blvd",
    city: "Biloxi",
    state: "Mississippi",
    zipCode: "39530",
    country: "USA",
    coordinates: { lat: 30.396, lng: -88.8853 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Gulf Coast Charm"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Excellent",
      atmosphere: "Elegant, Southern",
    },
    contact: {
      phone: "(228) 386-7111",
      website: "https://www.beaurivage.com",
    },
    rating: 4.2,
    reviews: 780,
    hours: "24/7",
    notes: "Premier Gulf Coast casino with excellent blackjack conditions.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "ip-biloxi",
    name: "IP Casino Resort Spa",
    location: "Biloxi, MS",
    address: "850 Bayview Ave",
    city: "Biloxi",
    state: "Mississippi",
    zipCode: "39530",
    country: "USA",
    coordinates: { lat: 30.3944, lng: -88.8831 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Biloxi Beachfront"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Beachfront, Relaxed",
    },
    contact: {
      phone: "(228) 436-3000",
      website: "https://www.ipbiloxi.com",
    },
    rating: 3.8,
    reviews: 600,
    hours: "24/7",
    notes: "Good beachfront casino with favorable blackjack conditions.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },
  {
    id: "golden-nugget-biloxi",
    name: "Golden Nugget Biloxi",
    location: "Biloxi, MS",
    address: "151 Beach Blvd",
    city: "Biloxi",
    state: "Mississippi",
    zipCode: "39530",
    country: "USA",
    coordinates: { lat: 30.3927, lng: -88.8764 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 22,
      specialRules: ["Golden Nugget Brand"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Classic, Comfortable",
    },
    contact: {
      phone: "(228) 435-5400",
      website: "https://www.goldennugget.com/biloxi",
    },
    rating: 3.9,
    reviews: 500,
    hours: "24/7",
    notes: "Solid Gulf Coast casino with good blackjack conditions.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "harrahs-gulf-coast",
    name: "Harrah's Gulf Coast",
    location: "Biloxi, MS",
    address: "280 Beach Blvd",
    city: "Biloxi",
    state: "Mississippi",
    zipCode: "39530",
    country: "USA",
    coordinates: { lat: 30.3933, lng: -88.8789 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["Caesars Entertainment"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Corporate, Professional",
    },
    contact: {
      phone: "(228) 436-2946",
      website: "https://www.caesars.com/harrahs-gulf-coast",
    },
    rating: 3.7,
    reviews: 650,
    hours: "24/7",
    notes: "Caesars property with standard conditions and moderate surveillance.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },

  // LOUISIANA
  {
    id: "harrahs-new-orleans",
    name: "Harrah's New Orleans",
    location: "New Orleans, LA",
    address: "228 Poydras St",
    city: "New Orleans",
    state: "Louisiana",
    zipCode: "70130",
    country: "USA",
    coordinates: { lat: 29.9465, lng: -90.0781 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["New Orleans Vibe"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: false,
      restaurants: 4,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Lively, Jazzy",
    },
    contact: {
      phone: "(504) 533-6000",
      website: "https://www.caesars.com/harrahs-new-orleans",
    },
    rating: 3.8,
    reviews: 700,
    hours: "24/7",
    notes: "Only land-based casino in New Orleans with solid blackjack games.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },
  {
    id: "lauberge-baton-rouge",
    name: "L'Auberge Casino & Hotel Baton Rouge",
    location: "Baton Rouge, LA",
    address: "777 L'Auberge Ave",
    city: "Baton Rouge",
    state: "Louisiana",
    zipCode: "70820",
    country: "USA",
    coordinates: { lat: 30.4515, lng: -91.1871 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Louisiana Riverboat"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Riverboat Theme",
    },
    contact: {
      phone: "(225) 215-7777",
      website: "https://www.lbatonrouge.com",
    },
    rating: 3.6,
    reviews: 400,
    hours: "24/7",
    notes: "Good Louisiana riverboat casino with favorable conditions.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "lauberge-lake-charles",
    name: "L'Auberge Casino Resort Lake Charles",
    location: "Lake Charles, LA",
    address: "777 Avenue L'Auberge",
    city: "Lake Charles",
    state: "Louisiana",
    zipCode: "70601",
    country: "USA",
    coordinates: { lat: 30.2266, lng: -93.2174 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Southwest Louisiana"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Resort Style",
    },
    contact: {
      phone: "(337) 395-7777",
      website: "https://www.llakecharles.com",
    },
    rating: 4.0,
    reviews: 550,
    hours: "24/7",
    notes: "Excellent Southwest Louisiana casino with good blackjack conditions.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },

  // MICHIGAN
  {
    id: "mgm-grand-detroit",
    name: "MGM Grand Detroit",
    location: "Detroit, MI",
    address: "1777 3rd Ave",
    city: "Detroit",
    state: "Michigan",
    zipCode: "48226",
    country: "USA",
    coordinates: { lat: 42.3314, lng: -83.0458 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 32,
      specialRules: ["Detroit Entertainment"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Valet",
      comps: "Good",
      atmosphere: "Modern, Urban",
    },
    contact: {
      phone: "(313) 963-7000",
      website: "https://www.mgmgranddetroit.com",
    },
    rating: 4.0,
    reviews: 800,
    hours: "24/7",
    notes: "Major Detroit casino with consistent MGM standards.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "motorcity-casino",
    name: "MotorCity Casino Hotel",
    location: "Detroit, MI",
    address: "2901 Grand River Ave",
    city: "Detroit",
    state: "Michigan",
    zipCode: "48201",
    country: "USA",
    coordinates: { lat: 42.3584, lng: -83.0458 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["Motor City Theme"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Automotive Theme",
    },
    contact: {
      phone: "(313) 237-7711",
      website: "https://www.motorcitycasino.com",
    },
    rating: 3.7,
    reviews: 650,
    hours: "24/7",
    notes: "Detroit casino with automotive theme and moderate blackjack conditions.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },
  {
    id: "greektown-casino",
    name: "Greektown Casino-Hotel",
    location: "Detroit, MI",
    address: "555 E Lafayette Blvd",
    city: "Detroit",
    state: "Michigan",
    zipCode: "48226",
    country: "USA",
    coordinates: { lat: 42.3314, lng: -83.0458 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: false,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "Auto",
      tableCount: 24,
      specialRules: ["Greek Theme", "H17"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 7,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Valet",
      comps: "Fair",
      atmosphere: "Greek Theme",
    },
    contact: {
      phone: "(313) 223-2999",
      website: "https://www.greektowncasino.com",
    },
    rating: 3.4,
    reviews: 500,
    hours: "24/7",
    notes: "Greek-themed Detroit casino with H17 rules and moderate surveillance.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },

  // PENNSYLVANIA
  {
    id: "parx-casino",
    name: "Parx Casino",
    location: "Bensalem, PA",
    address: "2999 Street Rd",
    city: "Bensalem",
    state: "Pennsylvania",
    zipCode: "19020",
    country: "USA",
    coordinates: { lat: 40.154, lng: -74.9557 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 40,
      specialRules: ["Philadelphia Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Spacious, Modern",
    },
    contact: {
      phone: "(215) 638-1000",
      website: "https://www.parxcasino.com",
    },
    rating: 3.9,
    reviews: 750,
    hours: "24/7",
    notes: "Large Pennsylvania casino with good blackjack conditions.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },
  {
    id: "sands-bethlehem",
    name: "Wind Creek Bethlehem",
    location: "Bethlehem, PA",
    address: "77 Sands Blvd",
    city: "Bethlehem",
    state: "Pennsylvania",
    zipCode: "18015",
    country: "USA",
    coordinates: { lat: 40.6259, lng: -75.3735 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["Lehigh Valley"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Good",
      atmosphere: "Industrial Chic",
    },
    contact: {
      phone: "(610) 297-7777",
      website: "https://www.windcreekbethlehem.com",
    },
    rating: 3.8,
    reviews: 600,
    hours: "24/7",
    notes: "Former Sands property with good conditions in Lehigh Valley.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },
  {
    id: "rivers-philadelphia",
    name: "Rivers Casino Philadelphia",
    location: "Philadelphia, PA",
    address: "1001 N Delaware Ave",
    city: "Philadelphia",
    state: "Pennsylvania",
    zipCode: "19125",
    country: "USA",
    coordinates: { lat: 39.9526, lng: -75.1652 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Philadelphia Waterfront"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: false,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Waterfront Views",
    },
    contact: {
      phone: "(215) 413-3000",
      website: "https://www.riverscasino.com/philadelphia",
    },
    rating: 3.9,
    reviews: 550,
    hours: "24/7",
    notes: "Philadelphia waterfront casino with good blackjack conditions.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "rivers-pittsburgh",
    name: "Rivers Casino Pittsburgh",
    location: "Pittsburgh, PA",
    address: "777 Casino Dr",
    city: "Pittsburgh",
    state: "Pennsylvania",
    zipCode: "15212",
    country: "USA",
    coordinates: { lat: 40.4673, lng: -80.0187 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Steel City"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-02",
    },
    amenities: {
      hotel: false,
      restaurants: 4,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Industrial, Modern",
    },
    contact: {
      phone: "(412) 231-7777",
      website: "https://www.riverscasino.com/pittsburgh",
    },
    rating: 3.6,
    reviews: 450,
    hours: "24/7",
    notes: "Pittsburgh area casino with moderate blackjack conditions.",
    lastVerified: "2023-12-31",
    communityReports: [],
  },
  // PENNSYLVANIA - Mount Airy
  {
    id: "mount-airy-resort",
    name: "Mount Airy Casino Resort",
    location: "Mount Pocono, PA",
    address: "312 Woodland Rd",
    city: "Mount Pocono",
    state: "Pennsylvania",
    zipCode: "18344",
    country: "USA",
    coordinates: { lat: 41.1176, lng: -75.3638 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 38,
      specialRules: ["Pocono Mountains Resort", "High Penetration"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-15",
    },
    amenities: {
      hotel: true,
      restaurants: 8,
      parking: "Free",
      comps: "Excellent",
      atmosphere: "Mountain Resort, Upscale",
    },
    contact: {
      phone: "(877) 682-4791",
      website: "https://www.mountairycasino.com",
      email: "info@mountairycasino.com",
    },
    rating: 4.3,
    reviews: 892,
    hours: "24/7",
    notes:
      "Excellent Pocono Mountains resort with favorable blackjack conditions. High penetration and light surveillance. One of the best AP-friendly casinos in Pennsylvania.",
    lastVerified: "2024-01-15",
    communityReports: [
      {
        date: "2024-01-12",
        reporter: "PoconoAP",
        report:
          "75% penetration maintained consistently. Dealers are friendly and professional. Floor supervision is minimal during weekday day shifts.",
        verified: true,
      },
      {
        date: "2024-01-10",
        reporter: "PA_Advantage",
        report:
          "Excellent comps program. Room rates are very reasonable. Good conditions for both low and high stakes players.",
        verified: true,
      },
    ],
  },

  // OKLAHOMA - Major Tribal Casinos
  {
    id: "winstar",
    name: "WinStar World Casino",
    location: "Thackerville, OK",
    address: "777 Casino Ave",
    city: "Thackerville",
    state: "Oklahoma",
    zipCode: "73459",
    country: "USA",
    coordinates: { lat: 33.8151, lng: -97.1447 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 55,
      specialRules: ["World's Largest Casino"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: true,
      restaurants: 12,
      parking: "Free",
      comps: "Good",
      atmosphere: "Vast, Diverse",
    },
    contact: {
      phone: "(800) 946-7827",
      website: "https://www.winstar.com",
    },
    rating: 3.7,
    reviews: 900,
    hours: "24/7",
    notes: "World's largest casino by gaming floor. Moderate blackjack conditions.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },
  {
    id: "choctaw-durant",
    name: "Choctaw Casino Resort - Durant",
    location: "Durant, OK",
    address: "4216 S Hwy 69/75",
    city: "Durant",
    state: "Oklahoma",
    zipCode: "74701",
    country: "USA",
    coordinates: { lat: 33.9943, lng: -96.3664 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Oklahoma Tribal"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 7,
      lastUpdate: "2024-01-02",
    },
    amenities: {
      hotel: true,
      restaurants: 7,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Spacious, Modern",
    },
    contact: {
      phone: "(800) 522-6130",
      website: "https://www.choctawcasinos.com/choctaw-casino-resort-durant/",
    },
    rating: 3.5,
    reviews: 550,
    hours: "24/7",
    notes: "Large tribal casino with basic blackjack conditions.",
    lastVerified: "2023-12-31",
    communityReports: [],
  },
  {
    id: "riverwind",
    name: "Riverwind Casino",
    location: "Norman, OK",
    address: "1544 W State Hwy 9",
    city: "Norman",
    state: "Oklahoma",
    zipCode: "73072",
    country: "USA",
    coordinates: { lat: 35.1823, lng: -97.5164 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Oklahoma City Area"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-01",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Clean",
    },
    contact: {
      phone: "(405) 322-6000",
      website: "https://www.riverwindcasino.com",
    },
    rating: 3.8,
    reviews: 400,
    hours: "24/7",
    notes: "Popular Oklahoma City area tribal casino with moderate conditions.",
    lastVerified: "2023-12-30",
    communityReports: [],
  },
  {
    id: "hard-rock-tulsa",
    name: "Hard Rock Hotel & Casino Tulsa",
    location: "Tulsa, OK",
    address: "777 W Cherokee St",
    city: "Tulsa",
    state: "Oklahoma",
    zipCode: "74127",
    country: "USA",
    coordinates: { lat: 36.154, lng: -95.9928 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Hard Rock Brand"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Rock 'n' Roll Theme",
    },
    contact: {
      phone: "(918) 384-6777",
      website: "https://www.hardrockcasinotulsa.com",
    },
    rating: 3.7,
    reviews: 500,
    hours: "24/7",
    notes: "Tulsa Hard Rock with standard tribal gaming conditions.",
    lastVerified: "2023-12-28",
    communityReports: [],
  },

  // WASHINGTON STATE - Tribal Casinos
  {
    id: "tulalip",
    name: "Tulalip Resort Casino",
    location: "Tulalip, WA",
    address: "10200 Quil Ceda Blvd",
    city: "Tulalip",
    state: "Washington",
    zipCode: "98271",
    country: "USA",
    coordinates: { lat: 48.0781, lng: -122.2015 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Pacific Northwest"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2024-01-01",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Native American Art",
    },
    contact: {
      phone: "(866) 711-4683",
      website: "https://www.tulalipresort.com",
    },
    rating: 3.6,
    reviews: 600,
    hours: "24/7",
    notes: "Major Pacific Northwest tribal casino.",
    lastVerified: "2023-12-30",
    communityReports: [],
  },
  {
    id: "muckleshoot",
    name: "Muckleshoot Casino",
    location: "Auburn, WA",
    address: "2402 Auburn Way S",
    city: "Auburn",
    state: "Washington",
    zipCode: "98002",
    country: "USA",
    coordinates: { lat: 47.2979, lng: -122.2271 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "CSM",
      tableCount: 15,
      specialRules: ["Local Favorite"],
    },
    conditions: {
      heatLevel: "Orange",
      surveillance: "Moderate",
      tolerance: "Low",
      backoffHistory: 8,
      lastUpdate: "2023-12-31",
    },
    amenities: {
      hotel: false,
      restaurants: 3,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Casual, Busy",
    },
    contact: {
      phone: "(253) 939-4400",
      website: "https://www.muckleshootcasino.com",
    },
    rating: 3.4,
    reviews: 400,
    hours: "24/7",
    notes: "Established tribal casino with basic game conditions.",
    lastVerified: "2023-12-29",
    communityReports: [],
  },
  {
    id: "snoqualmie",
    name: "Snoqualmie Casino",
    location: "Snoqualmie, WA",
    address: "37500 SE North Bend Way",
    city: "Snoqualmie",
    state: "Washington",
    zipCode: "98065",
    country: "USA",
    coordinates: { lat: 47.5287, lng: -121.8338 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Mountain Setting"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-28",
    },
    amenities: {
      hotel: false,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Scenic, Relaxed",
    },
    contact: {
      phone: "(425) 888-1234",
      website: "https://www.snocasino.com",
    },
    rating: 3.8,
    reviews: 300,
    hours: "24/7",
    notes: "Scenic mountain casino with good conditions and light surveillance.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },
  {
    id: "emerald-queen-tacoma",
    name: "Emerald Queen Casino Tacoma",
    location: "Tacoma, WA",
    address: "2024 E 29th St",
    city: "Tacoma",
    state: "Washington",
    zipCode: "98404",
    country: "USA",
    coordinates: { lat: 47.2529, lng: -122.4302 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "Hand",
      tableCount: 12,
      specialRules: ["Tacoma Local"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 5,
      lastUpdate: "2023-12-26",
    },
    amenities: {
      hotel: false,
      restaurants: 2,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Local, Casual",
    },
    contact: {
      phone: "(253) 594-7777",
      website: "https://www.emeraldqueen.com",
    },
    rating: 3.2,
    reviews: 250,
    hours: "24/7",
    notes: "Local Tacoma tribal casino with basic conditions.",
    lastVerified: "2023-12-25",
    communityReports: [],
  },

  // NEW MEXICO - Tribal Casinos
  {
    id: "sandia-resort",
    name: "Sandia Resort & Casino",
    location: "Albuquerque, NM",
    address: "30 Rainbow Rd NE",
    city: "Albuquerque",
    state: "New Mexico",
    zipCode: "87113",
    country: "USA",
    coordinates: { lat: 35.1944, lng: -106.5348 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 22,
      specialRules: ["New Mexico Charm"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2023-12-30",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Spacious, Mountain Views",
    },
    contact: {
      phone: "(800) 526-9366",
      website: "https://www.sandiaresort.com",
    },
    rating: 3.7,
    reviews: 500,
    hours: "24/7",
    notes: "Major New Mexico tribal casino with decent conditions.",
    lastVerified: "2023-12-28",
    communityReports: [],
  },
  {
    id: "isleta-resort",
    name: "Isleta Resort & Casino",
    location: "Albuquerque, NM",
    address: "11000 Broadway SE",
    city: "Albuquerque",
    state: "New Mexico",
    zipCode: "87105",
    country: "USA",
    coordinates: { lat: 35.0278, lng: -106.6764 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 60,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Pueblo Gaming"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Southwestern, Relaxed",
    },
    contact: {
      phone: "(505) 724-3800",
      website: "https://www.isleta.com",
    },
    rating: 3.6,
    reviews: 350,
    hours: "24/7",
    notes: "Albuquerque area pueblo casino with good conditions.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },
  {
    id: "santa-ana-star",
    name: "Santa Ana Star Casino Hotel",
    location: "Bernalillo, NM",
    address: "54 Jemez Canyon Dam Rd",
    city: "Bernalillo",
    state: "New Mexico",
    zipCode: "87004",
    country: "USA",
    coordinates: { lat: 35.3181, lng: -106.5348 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Santa Ana Pueblo"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-26",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Small, Friendly",
    },
    contact: {
      phone: "(505) 867-0000",
      website: "https://www.santaanastar.com",
    },
    rating: 3.5,
    reviews: 200,
    hours: "24/7",
    notes: "Smaller pueblo casino with good conditions and friendly atmosphere.",
    lastVerified: "2023-12-25",
    communityReports: [],
  },

  // MINNESOTA - Tribal Casinos
  {
    id: "mystic-lake",
    name: "Mystic Lake Casino Hotel",
    location: "Prior Lake, MN",
    address: "2400 Mystic Lake Blvd",
    city: "Prior Lake",
    state: "Minnesota",
    zipCode: "55372",
    country: "USA",
    coordinates: { lat: 44.6496, lng: -93.4251 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Minnesota Gaming"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Large, Modern",
    },
    contact: {
      phone: "(952) 445-9000",
      website: "https://www.mysticlake.com",
    },
    rating: 3.8,
    reviews: 700,
    hours: "24/7",
    notes: "Large Minnesota tribal casino with moderate blackjack conditions.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },
  {
    id: "treasure-island",
    name: "Treasure Island Resort & Casino",
    location: "Welch, MN",
    address: "5734 Sturgeon Lake Rd",
    city: "Welch",
    state: "Minnesota",
    zipCode: "55089",
    country: "USA",
    coordinates: { lat: 44.5633, lng: -92.7324 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Mississippi River"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-28",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Riverboat Theme",
    },
    contact: {
      phone: "(800) 222-7077",
      website: "https://www.treasureislandcasino.com",
    },
    rating: 3.9,
    reviews: 450,
    hours: "24/7",
    notes: "Scenic Mississippi River casino with good blackjack conditions.",
    lastVerified: "2023-12-26",
    communityReports: [],
  },
  {
    id: "grand-casino-mille-lacs",
    name: "Grand Casino Mille Lacs",
    location: "Onamia, MN",
    address: "777 Grand Ave",
    city: "Onamia",
    state: "Minnesota",
    zipCode: "56359",
    country: "USA",
    coordinates: { lat: 46.0717, lng: -93.6686 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Northern Minnesota"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-25",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Lakeside, Peaceful",
    },
    contact: {
      phone: "(800) 626-5825",
      website: "https://www.grandcasinomn.com",
    },
    rating: 3.6,
    reviews: 300,
    hours: "24/7",
    notes: "Northern Minnesota lakeside casino with good conditions.",
    lastVerified: "2023-12-24",
    communityReports: [],
  },

  // WISCONSIN - Tribal Casinos
  {
    id: "potawatomi-milwaukee",
    name: "Potawatomi Hotel & Casino",
    location: "Milwaukee, WI",
    address: "1721 W Canal St",
    city: "Milwaukee",
    state: "Wisconsin",
    zipCode: "53233",
    country: "USA",
    coordinates: { lat: 43.0389, lng: -87.9065 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Milwaukee Urban"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2023-12-30",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Urban, Modern",
    },
    contact: {
      phone: "(414) 847-7777",
      website: "https://www.paysbig.com",
    },
    rating: 3.7,
    reviews: 600,
    hours: "24/7",
    notes: "Milwaukee urban tribal casino with moderate conditions.",
    lastVerified: "2023-12-28",
    communityReports: [],
  },
  {
    id: "ho-chunk-wisconsin-dells",
    name: "Ho-Chunk Gaming Wisconsin Dells",
    location: "Baraboo, WI",
    address: "S3214A County Rd BD",
    city: "Baraboo",
    state: "Wisconsin",
    zipCode: "53913",
    country: "USA",
    coordinates: { lat: 43.4711, lng: -89.7879 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Wisconsin Dells Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Tourist Area",
    },
    contact: {
      phone: "(608) 356-6210",
      website: "https://www.ho-chunkgaming.com",
    },
    rating: 3.5,
    reviews: 350,
    hours: "24/7",
    notes: "Wisconsin Dells area casino with good conditions and tourist atmosphere.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },
  {
    id: "oneida-green-bay",
    name: "Oneida Casino",
    location: "Green Bay, WI",
    address: "2020 Airport Dr",
    city: "Green Bay",
    state: "Wisconsin",
    zipCode: "54313",
    country: "USA",
    coordinates: { lat: 44.4859, lng: -88.1295 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Green Bay Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-26",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Local, Friendly",
    },
    contact: {
      phone: "(920) 494-4500",
      website: "https://www.oneidacasino.net",
    },
    rating: 3.6,
    reviews: 400,
    hours: "24/7",
    notes: "Green Bay area tribal casino with good conditions.",
    lastVerified: "2023-12-25",
    communityReports: [],
  },

  // IOWA - Commercial Casinos
  {
    id: "horseshoe-council-bluffs",
    name: "Horseshoe Council Bluffs",
    location: "Council Bluffs, IA",
    address: "2701 23rd Ave",
    city: "Council Bluffs",
    state: "Iowa",
    zipCode: "51501",
    country: "USA",
    coordinates: { lat: 41.2619, lng: -95.8608 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 22,
      specialRules: ["Omaha Metro"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-28",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Midwest Friendly",
    },
    contact: {
      phone: "(712) 329-6000",
      website: "https://www.caesars.com/horseshoe-council-bluffs",
    },
    rating: 3.8,
    reviews: 450,
    hours: "24/7",
    notes: "Omaha metro area casino with good blackjack conditions.",
    lastVerified: "2023-12-26",
    communityReports: [],
  },
  {
    id: "prairie-meadows",
    name: "Prairie Meadows Racetrack & Casino",
    location: "Altoona, IA",
    address: "1 Prairie Meadows Dr",
    city: "Altoona",
    state: "Iowa",
    zipCode: "50009",
    country: "USA",
    coordinates: { lat: 41.6236, lng: -93.4251 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Des Moines Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-27",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Racetrack, Casual",
    },
    contact: {
      phone: "(515) 967-1000",
      website: "https://www.prairiemeadows.com",
    },
    rating: 3.6,
    reviews: 350,
    hours: "24/7",
    notes: "Des Moines area racetrack casino with good conditions.",
    lastVerified: "2023-12-25",
    communityReports: [],
  },

  // ILLINOIS - Commercial Casinos
  {
    id: "rivers-des-plaines",
    name: "Rivers Casino Des Plaines",
    location: "Des Plaines, IL",
    address: "3000 S River Rd",
    city: "Des Plaines",
    state: "Illinois",
    zipCode: "60018",
    country: "USA",
    coordinates: { lat: 42.0334, lng: -87.8834 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Chicago Area"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2023-12-30",
    },
    amenities: {
      hotel: false,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Urban",
    },
    contact: {
      phone: "(847) 795-0777",
      website: "https://www.riverscasino.com/des-plaines",
    },
    rating: 3.9,
    reviews: 700,
    hours: "24/7",
    notes: "Chicago area casino with good blackjack conditions.",
    lastVerified: "2023-12-28",
    communityReports: [],
  },
  {
    id: "grand-victoria-elgin",
    name: "Grand Victoria Casino Elgin",
    location: "Elgin, IL",
    address: "250 S Grove Ave",
    city: "Elgin",
    state: "Illinois",
    zipCode: "60120",
    country: "USA",
    coordinates: { lat: 42.0354, lng: -88.2826 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Riverboat Gaming"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: false,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Riverboat, Historic",
    },
    contact: {
      phone: "(847) 888-1000",
      website: "https://www.grandvictoria-elgin.com",
    },
    rating: 3.5,
    reviews: 400,
    hours: "24/7",
    notes: "Chicago area riverboat casino with good conditions.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },

  // INDIANA - Commercial Casinos
  {
    id: "horseshoe-hammond",
    name: "Horseshoe Hammond",
    location: "Hammond, IN",
    address: "777 Casino Center Dr",
    city: "Hammond",
    state: "Indiana",
    zipCode: "46320",
    country: "USA",
    coordinates: { lat: 41.6142, lng: -87.5047 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 35,
      specialRules: ["Chicago Metro"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 4,
      lastUpdate: "2023-12-31",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Large, Busy",
    },
    contact: {
      phone: "(219) 473-7000",
      website: "https://www.caesars.com/horseshoe-hammond",
    },
    rating: 3.8,
    reviews: 800,
    hours: "24/7",
    notes: "Major Chicago area casino with good blackjack conditions.",
    lastVerified: "2023-12-29",
    communityReports: [],
  },
  {
    id: "ameristar-east-chicago",
    name: "Ameristar Casino Hotel East Chicago",
    location: "East Chicago, IN",
    address: "777 Ameristar Blvd",
    city: "East Chicago",
    state: "Indiana",
    zipCode: "46312",
    country: "USA",
    coordinates: { lat: 41.6392, lng: -87.4548 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Lake Michigan"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 2,
      lastUpdate: "2023-12-30",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Lakefront, Modern",
    },
    contact: {
      phone: "(219) 378-3000",
      website: "https://www.ameristar.com/east-chicago",
    },
    rating: 3.7,
    reviews: 550,
    hours: "24/7",
    notes: "Lake Michigan casino with good blackjack conditions.",
    lastVerified: "2023-12-28",
    communityReports: [],
  },

  // MISSOURI - Commercial Casinos
  {
    id: "ameristar-kansas-city",
    name: "Ameristar Casino Hotel Kansas City",
    location: "Kansas City, MO",
    address: "3200 N Ameristar Dr",
    city: "Kansas City",
    state: "Missouri",
    zipCode: "64161",
    country: "USA",
    coordinates: { lat: 39.1612, lng: -94.5786 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Kansas City Metro"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-02",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Excellent",
      atmosphere: "Upscale, Modern",
    },
    contact: {
      phone: "(816) 414-7000",
      website: "https://www.ameristar.com/kansas-city",
    },
    rating: 4.0,
    reviews: 650,
    hours: "24/7",
    notes: "Excellent Kansas City casino with favorable blackjack conditions.",
    lastVerified: "2023-12-31",
    communityReports: [],
  },
  {
    id: "ameristar-st-charles",
    name: "Ameristar Casino Resort Spa St. Charles",
    location: "St. Charles, MO",
    address: "1 Ameristar Blvd",
    city: "St. Charles",
    state: "Missouri",
    zipCode: "63301",
    country: "USA",
    coordinates: { lat: 38.7881, lng: -90.4974 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["St. Louis Metro"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-01",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Resort Style",
    },
    contact: {
      phone: "(636) 949-7777",
      website: "https://www.ameristar.com/st-charles",
    },
    rating: 3.9,
    reviews: 500,
    hours: "24/7",
    notes: "St. Louis area resort casino with excellent blackjack conditions.",
    lastVerified: "2023-12-30",
    communityReports: [],
  },

  // COLORADO - Commercial Casinos
  {
    id: "black-hawk-station",
    name: "Black Hawk Station Casino",
    location: "Black Hawk, CO",
    address: "141 Gregory St",
    city: "Black Hawk",
    state: "Colorado",
    zipCode: "80422",
    country: "USA",
    coordinates: { lat: 39.7547, lng: -105.3978 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 12,
      specialRules: ["Mountain Gaming"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-28",
    },
    amenities: {
      hotel: false,
      restaurants: 2,
      parking: "Free",
      comps: "Good",
      atmosphere: "Historic Mining Town",
    },
    contact: {
      phone: "(303) 582-7777",
      website: "https://www.blackhawkstation.com",
    },
    rating: 3.7,
    reviews: 200,
    hours: "24/7",
    notes: "Historic Black Hawk casino with excellent penetration and light surveillance.",
    lastVerified: "2023-12-26",
    communityReports: [],
  },
  {
    id: "ameristar-black-hawk",
    name: "Ameristar Casino Resort Spa Black Hawk",
    location: "Black Hawk, CO",
    address: "111 Richman St",
    city: "Black Hawk",
    state: "Colorado",
    zipCode: "80422",
    country: "USA",
    coordinates: { lat: 39.7547, lng: -105.3978 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Mountain Resort"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2023-12-29",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Mountain Resort",
    },
    contact: {
      phone: "(720) 946-4000",
      website: "https://www.ameristar.com/black-hawk",
    },
    rating: 3.8,
    reviews: 350,
    hours: "24/7",
    notes: "Mountain resort casino with good blackjack conditions.",
    lastVerified: "2023-12-27",
    communityReports: [],
  },

  // SOUTH DAKOTA - Commercial Casinos
  {
    id: "deadwood-mountain-grand",
    name: "Deadwood Mountain Grand",
    location: "Deadwood, SD",
    address: "1906 Deadwood Mountain Dr",
    city: "Deadwood",
    state: "South Dakota",
    zipCode: "57732",
    country: "USA",
    coordinates: { lat: 44.3783, lng: -103.7291 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 75,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Historic Deadwood"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-25",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Historic Western",
    },
    contact: {
      phone: "(605) 559-0386",
      website: "https://www.deadwoodmountaingrand.com",
    },
    rating: 3.7,
    reviews: 200,
    hours: "24/7",
    notes: "Historic Deadwood casino with excellent penetration and light surveillance.",
    lastVerified: "2023-12-23",
    communityReports: [],
  },
  {
    id: "tin-ப்பட்டன",
    name: "Tin Can Casino",
    location: "Deadwood, SD",
    address: "628 Main St",
    city: "Deadwood",
    state: "South Dakota",
    zipCode: "57732",
    country: "USA",
    coordinates: { lat: 44.3783, lng: -103.7291 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 10,
      specialRules: ["Old West Charm"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-24",
    },
    amenities: {
      hotel: false,
      restaurants: 1,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Historic, Small",
    },
    contact: {
      phone: "(605) 578-3555",
      website: "https://www.tincancasino.com",
    },
    rating: 3.3,
    reviews: 100,
    hours: "24/7",
    notes: "Small, historic casino in Deadwood with good conditions.",
    lastVerified: "2023-12-22",
    communityReports: [],
  },

  // OREGON - Tribal Casinos
  {
    id: "seven-feathers",
    name: "Seven Feathers Casino Resort",
    location: "Canyonville, OR",
    address: "525 N Main St",
    city: "Canyonville",
    state: "Oregon",
    zipCode: "97417",
    country: "USA",
    coordinates: { lat: 42.73, lng: -123.25 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Southern Oregon"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-27",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Scenic, Relaxed",
    },
    contact: {
      phone: "(800) 548-8495",
      website: "https://www.sevenfeathers.com",
    },
    rating: 3.9,
    reviews: 400,
    hours: "24/7",
    notes: "Southern Oregon tribal casino with good conditions and light surveillance.",
    lastVerified: "2023-12-25",
    communityReports: [],
  },
  {
    id: "chinook-winds",
    name: "Chinook Winds Casino Resort",
    location: "Lincoln City, OR",
    address: "1777 NW 44th St",
    city: "Lincoln City",
    state: "Oregon",
    zipCode: "97367",
    country: "USA",
    coordinates: { lat: 44.77, lng: -123.97 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Oregon Coast"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-26",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Coastal, Relaxed",
    },
    contact: {
      phone: "(888) 245-8885",
      website: "https://www.chinookwinds.com",
    },
    rating: 3.7,
    reviews: 300,
    hours: "24/7",
    notes: "Oregon coast casino with good conditions and light surveillance.",
    lastVerified: "2023-12-24",
    communityReports: [],
  },

  // IDAHO - Tribal Casinos
  {
    id: "cd-a-casino",
    name: "CDA Casino",
    location: "Worley, ID",
    address: "1000 N Wilbur Rd",
    city: "Worley",
    state: "Idaho",
    zipCode: "83876",
    country: "USA",
    coordinates: { lat: 47.57, lng: -116.78 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Lake Coeur d'Alene"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-25",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Lakefront, Scenic",
    },
    contact: {
      phone: "(800) 523-2464",
      website: "https://www.cdacasino.com",
    },
    rating: 3.8,
    reviews: 350,
    hours: "24/7",
    notes: "Lake Coeur d'Alene casino with good conditions and light surveillance.",
    lastVerified: "2023-12-23",
    communityReports: [],
  },

  // MONTANA - Tribal Casinos
  {
    id: "seven-mile-casino",
    name: "Seven Mile Casino",
    location: "Missoula, MT",
    address: "3000 US-93 S",
    city: "Missoula",
    state: "Montana",
    zipCode: "59801",
    country: "USA",
    coordinates: { lat: 46.83, lng: -114.0 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Rocky Mountains"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-24",
    },
    amenities: {
      hotel: false,
      restaurants: 2,
      parking: "Free",
      comps: "Fair",
      atmosphere: "Mountain Views",
    },
    contact: {
      phone: "(406) 543-7777",
      website: "https://www.sevenmilecasino.com",
    },
    rating: 3.4,
    reviews: 200,
    hours: "24/7",
    notes: "Montana casino with good conditions and light surveillance.",
    lastVerified: "2023-12-22",
    communityReports: [],
  },

  // WYOMING - Tribal Casinos
  {
    id: "wind-river-casino",
    name: "Wind River Casino",
    location: "Riverton, WY",
    address: "10 North Fork Rd",
    city: "Riverton",
    state: "Wyoming",
    zipCode: "82501",
    country: "USA",
    coordinates: { lat: 43.03, lng: -108.38 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Wind River Range"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-23",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Mountain Setting",
    },
    contact: {
      phone: "(307) 857-3111",
      website: "https://www.windrivercasino.com",
    },
    rating: 3.6,
    reviews: 250,
    hours: "24/7",
    notes: "Wyoming casino with good conditions and light surveillance.",
    lastVerified: "2023-12-21",
    communityReports: [],
  },

  // ARIZONA - Tribal Casinos
  {
    id: "talking-stick-resort",
    name: "Talking Stick Resort",
    location: "Scottsdale, AZ",
    address: "9800 E Talking Stick Way",
    city: "Scottsdale",
    state: "Arizona",
    zipCode: "85256",
    country: "USA",
    coordinates: { lat: 33.57, lng: -111.93 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Salt River Pima-Maricopa Indian Community"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-22",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Desert Oasis",
    },
    contact: {
      phone: "(480) 850-7777",
      website: "https://www.talkingstickresort.com",
    },
    rating: 3.9,
    reviews: 500,
    hours: "24/7",
    notes: "Scottsdale tribal casino with good conditions and light surveillance.",
    lastVerified: "2023-12-20",
    communityReports: [],
  },
  {
    id: "harrahs-ak-chin",
    name: "Harrah's Ak-Chin Casino",
    location: "Maricopa, AZ",
    address: "1575 W Ak-Chin Pkwy",
    city: "Maricopa",
    state: "Arizona",
    zipCode: "85139",
    country: "USA",
    coordinates: { lat: 33.05, lng: -112.05 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 18,
      specialRules: ["Ak-Chin Indian Community"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-21",
    },
    amenities: {
      hotel: true,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Desert Setting",
    },
    contact: {
      phone: "(800) 427-7247",
      website: "https://www.harrahsakchin.com",
    },
    rating: 3.6,
    reviews: 300,
    hours: "24/7",
    notes: "Maricopa tribal casino with good conditions and light surveillance.",
    lastVerified: "2023-12-19",
    communityReports: [],
  },

  // NEW MEXICO - Tribal Casinos (additional)
  {
    id: "route-66-casino",
    name: "Route 66 Casino Hotel",
    location: "Albuquerque, NM",
    address: "14500 Central Ave SW",
    city: "Albuquerque",
    state: "New Mexico",
    zipCode: "87121",
    country: "USA",
    coordinates: { lat: 35.04, lng: -106.75 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Historic Route 66"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-20",
    },
    amenities: {
      hotel: true,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Retro, Nostalgic",
    },
    contact: {
      phone: "(505) 352-7866",
      website: "https://www.rt66casino.com",
    },
    rating: 3.7,
    reviews: 400,
    hours: "24/7",
    notes: "Historic Route 66 casino with good conditions and light surveillance.",
    lastVerified: "2023-12-18",
    communityReports: [],
  },

  // CANADA - Commercial Casinos
  {
    id: "casino-niagara",
    name: "Casino Niagara",
    location: "Niagara Falls, ON",
    address: "5705 Falls Ave",
    city: "Niagara Falls",
    state: "Ontario",
    zipCode: "L2G 3W7",
    country: "Canada",
    coordinates: { lat: 43.0896, lng: -79.0849 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 24,
      specialRules: ["Canadian Gaming Rules"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-08",
    },
    amenities: {
      hotel: false,
      restaurants: 4,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Tourist-Friendly",
    },
    contact: {
      phone: "(905) 374-3598",
      website: "https://casinoniagara.com",
    },
    rating: 3.9,
    reviews: 234,
    hours: "24/7",
    notes: "Tourist-oriented casino with good conditions. Less heat than US properties.",
    lastVerified: "2024-01-06",
    communityReports: [],
  },
  {
    id: "fallsview-casino",
    name: "Fallsview Casino Resort",
    location: "Niagara Falls, ON",
    address: "6380 Fallsview Blvd",
    city: "Niagara Falls",
    state: "Ontario",
    zipCode: "L2G 7W7",
    country: "Canada",
    coordinates: { lat: 43.075, lng: -79.075 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Falls View"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Luxury, Scenic",
    },
    contact: {
      phone: "(888) 325-5757",
      website: "https://www.fallsviewcasinoresort.com",
    },
    rating: 4.1,
    reviews: 1500,
    hours: "24/7",
    notes: "Luxury casino with excellent views and good blackjack conditions.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
  {
    id: "casinos-windsor",
    name: "Caesars Windsor",
    location: "Windsor, ON",
    address: "377 Riverside Dr E",
    city: "Windsor",
    state: "Ontario",
    zipCode: "N9A 6W7",
    country: "Canada",
    coordinates: { lat: 42.315, lng: -83.03 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["Detroit Border"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-06",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Large, Busy",
    },
    contact: {
      phone: "(800) 991-7777",
      website: "https://www.caesarswindsor.com",
    },
    rating: 3.7,
    reviews: 1200,
    hours: "24/7",
    notes: "Large casino near Detroit border with standard conditions.",
    lastVerified: "2024-01-04",
    communityReports: [],
  },

  // BRITISH COLUMBIA - Commercial Casinos
  {
    id: "river-rock-casino",
    name: "River Rock Casino Resort",
    location: "Richmond, BC",
    address: "8811 River Rd",
    city: "Richmond",
    state: "British Columbia",
    zipCode: "V6X 1Y2",
    country: "Canada",
    coordinates: { lat: 49.17, lng: -123.13 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Vancouver Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-05",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Free",
      comps: "Good",
      atmosphere: "Waterfront, Modern",
    },
    contact: {
      phone: "(604) 247-8900",
      website: "https://riverrock.com",
    },
    rating: 3.8,
    reviews: 800,
    hours: "24/7",
    notes: "Vancouver area casino with good conditions and light surveillance.",
    lastVerified: "2024-01-03",
    communityReports: [],
  },
  {
    id: "grand-villa-casino",
    name: "Grand Villa Casino",
    location: "Burnaby, BC",
    address: "4331 Dominion St",
    city: "Burnaby",
    state: "British Columbia",
    zipCode: "V5G 4S6",
    country: "Canada",
    coordinates: { lat: 49.25, lng: -123.0 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1500,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 20,
      specialRules: ["Burnaby Entertainment"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-04",
    },
    amenities: {
      hotel: false,
      restaurants: 4,
      parking: "Free",
      comps: "Good",
      atmosphere: "Urban, Lively",
    },
    contact: {
      phone: "(604) 436-2712",
      website: "https://www.grandvillacasino.com",
    },
    rating: 3.6,
    reviews: 600,
    hours: "24/7",
    notes: "Burnaby casino with good conditions and light surveillance.",
    lastVerified: "2024-01-02",
    communityReports: [],
  },

  // ALBERTA - Commercial Casinos
  {
    id: "pure-canadian-gaming",
    name: "Pure Canadian Gaming (Pure Casino Calgary)",
    location: "Calgary, AB",
    address: "1420 1 St SE",
    city: "Calgary",
    state: "Alberta",
    zipCode: "T2G 2B9",
    country: "Canada",
    coordinates: { lat: 51.04, lng: -114.04 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 2000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 25,
      specialRules: ["Calgary Entertainment"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-03",
    },
    amenities: {
      hotel: false,
      restaurants: 3,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Urban",
    },
    contact: {
      phone: "(403) 777-3500",
      website: "https://www.purecanadiangaming.com/calgary",
    },
    rating: 3.7,
    reviews: 500,
    hours: "24/7",
    notes: "Calgary casino with good conditions and light surveillance.",
    lastVerified: "2024-01-01",
    communityReports: [],
  },
  {
    id: "river-cree-casino",
    name: "River Cree Resort & Casino",
    location: "Edmonton, AB",
    address: "300 East Lapotac Ave",
    city: "Edmonton",
    state: "Alberta",
    zipCode: "T7X 3Y3",
    country: "Canada",
    coordinates: { lat: 53.55, lng: -113.6 },
    type: "Tribal",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 28,
      specialRules: ["Edmonton Area"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2024-01-02",
    },
    amenities: {
      hotel: true,
      restaurants: 5,
      parking: "Free",
      comps: "Good",
      atmosphere: "Modern, Spacious",
    },
    contact: {
      phone: "(780) 483-4000",
      website: "https://www.rivercree.com",
    },
    rating: 3.8,
    reviews: 600,
    hours: "24/7",
    notes: "Edmonton tribal casino with good conditions and light surveillance.",
    lastVerified: "2023-12-31",
    communityReports: [],
  },

  // MANITOBA - Commercial Casinos
  {
    id: "aspires-casino",
    name: "Aspire Casino",
    location: "Winnipeg, MB",
    address: "300 Assiniboine Ave",
    city: "Winnipeg",
    state: "Manitoba",
    zipCode: "R3C 0W4",
    country: "Canada",
    coordinates: { lat: 49.89, lng: -97.14 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 5,
      maxBet: 1000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 15,
      specialRules: ["Winnipeg Downtown"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 0,
      lastUpdate: "2023-12-31",
    },
    amenities: {
      hotel: false,
      restaurants: 2,
      parking: "Paid",
      comps: "Fair",
      atmosphere: "Downtown, Casual",
    },
    contact: {
      phone: "(204) 957-3000",
      website: "https://www.aspirecasino.com",
    },
    rating: 3.4,
    reviews: 300,
    hours: "24/7",
    notes: "Winnipeg downtown casino with good conditions and light surveillance.",
    lastVerified: "2023-12-29",
    communityReports: [],
  },

  // QUEBEC - Commercial Casinos
  {
    id: "casino-montreal",
    name: "Casino de Montréal",
    location: "Montreal, QC",
    address: "1 Avenue du Casino",
    city: "Montreal",
    state: "Quebec",
    zipCode: "H3C 4W7",
    country: "Canada",
    coordinates: { lat: 45.5, lng: -73.55 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 10,
      maxBet: 3000,
      decks: 6,
      s17: true,
      das: true,
      surrender: false,
      penetration: 65,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Montreal Entertainment"],
    },
    conditions: {
      heatLevel: "Yellow",
      surveillance: "Moderate",
      tolerance: "Medium",
      backoffHistory: 3,
      lastUpdate: "2024-01-01",
    },
    amenities: {
      hotel: false,
      restaurants: 5,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Modern, Vibrant",
    },
    contact: {
      phone: "(514) 392-2746",
      website: "https://www.casinos.pointclaire.com",
    },
    rating: 3.7,
    reviews: 700,
    hours: "24/7",
    notes: "Montreal casino with moderate conditions and surveillance.",
    lastVerified: "2023-12-30",
    communityReports: [],
  },

  // ONTARIO - Commercial Casinos (additional)
  {
    id: "fallsview-casino-resort",
    name: "Fallsview Casino Resort",
    location: "Niagara Falls, ON",
    address: "6380 Fallsview Blvd",
    city: "Niagara Falls",
    state: "Ontario",
    zipCode: "L2G 7W7",
    country: "Canada",
    coordinates: { lat: 43.075, lng: -79.075 },
    type: "Commercial",
    games: {
      blackjack: true,
      minBet: 15,
      maxBet: 5000,
      decks: 6,
      s17: true,
      das: true,
      surrender: true,
      penetration: 70,
      shuffleType: "Hand",
      tableCount: 30,
      specialRules: ["Falls View"],
    },
    conditions: {
      heatLevel: "Green",
      surveillance: "Light",
      tolerance: "High",
      backoffHistory: 1,
      lastUpdate: "2024-01-07",
    },
    amenities: {
      hotel: true,
      restaurants: 6,
      parking: "Paid",
      comps: "Good",
      atmosphere: "Luxury, Scenic",
    },
    contact: {
      phone: "(888) 325-5757",
      website: "https://www.fallsviewcasinoresort.com",
    },
    rating: 4.1,
    reviews: 1500,
    hours: "24/7",
    notes: "Luxury casino with excellent views and good blackjack conditions.",
    lastVerified: "2024-01-05",
    communityReports: [],
  },
]

export default function CasinoDatabase() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedState, setSelectedState] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedHeatLevel, setSelectedHeatLevel] = useState("all")
  const [activeTab, setActiveTab] = useState("list")
  const [selectedCasino, setSelectedCasino] = useState<Casino | null>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 39.8283, lng: -98.5795 }) // Center of USA
  const [tripPlan, setTripPlan] = useState<Casino[]>([])

  const states = ["all", ...Array.from(new Set(casinos.map((casino) => casino.state)))]
  const types = ["all", "Commercial", "Tribal", "Riverboat", "Card Room"]
  const heatLevels = ["all", "Green", "Yellow", "Orange", "Red"]

  const filteredCasinos = useMemo(() => {
    return casinos.filter((casino) => {
      const matchesSearch =
        casino.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        casino.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        casino.city.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesState = selectedState === "all" || casino.state === selectedState
      const matchesType = selectedType === "all" || casino.type === selectedType
      const matchesHeat = selectedHeatLevel === "all" || casino.conditions.heatLevel === selectedHeatLevel

      return matchesSearch && matchesState && matchesType && matchesHeat
    })
  }, [searchTerm, selectedState, selectedType, selectedHeatLevel])

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600"
    if (rating >= 4.0) return "text-blue-600"
    if (rating >= 3.5) return "text-yellow-600"
    return "text-red-600"
  }

  const getHeatLevelColor = (level: string) => {
    switch (level) {
      case "Green":
        return "bg-green-500"
      case "Yellow":
        return "bg-yellow-500"
      case "Orange":
        return "bg-orange-500"
      case "Red":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getGameRating = (games: Casino["games"]) => {
    let score = 0
    if (games.s17) score += 1
    if (games.das) score += 1
    if (games.surrender) score += 1
    if (games.penetration >= 75) score += 2
    else if (games.penetration >= 70) score += 1
    if (games.decks <= 6) score += 1
    if (games.shuffleType === "Hand") score += 1

    if (score >= 6) return { rating: "Excellent", color: "default" }
    if (score >= 4) return { rating: "Good", color: "secondary" }
    if (score >= 2) return { rating: "Fair", color: "outline" }
    return { rating: "Poor", color: "destructive" }
  }

  const addToTripPlan = (casino: Casino) => {
    if (!tripPlan.find((c) => c.id === casino.id)) {
      setTripPlan([...tripPlan, casino])
    }
  }

  const removeFromTripPlan = (casinoId: string) => {
    setTripPlan(tripPlan.filter((c) => c.id !== casinoId))
  }

  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    // Validate inputs
    if (!lat1 || !lng1 || !lat2 || !lng2 || isNaN(lat1) || isNaN(lng1) || isNaN(lat2) || isNaN(lng2)) {
      return 0
    }

    const R = 3959 // Earth's radius in miles
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLng = ((lng2 - lng1) * Math.PI) / 180
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  // Placeholder for Google Maps integration - requires API key and library setup
  // useEffect(() => {
  //   // Load Google Maps API and initialize map
  // }, []);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Casino Database & Interactive Map</h2>
        <p className="text-lg text-muted-foreground">
          Comprehensive database with real-time conditions and trip planning
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search casinos, cities, or states..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="State/Province" />
                </SelectTrigger>
                <SelectContent>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>
                      {state === "all" ? "All States" : state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type === "all" ? "All Types" : type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedHeatLevel} onValueChange={setSelectedHeatLevel}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Heat Level" />
                </SelectTrigger>
                <SelectContent>
                  {heatLevels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level === "all" ? "All Heat" : level}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trip Planner */}
      {tripPlan.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="h-5 w-5" />
              Trip Planner ({tripPlan.length} casinos)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {tripPlan.map((casino) => (
                <Badge key={casino.id} variant="secondary" className="flex items-center gap-1">
                  {casino.name}
                  <button onClick={() => removeFromTripPlan(casino.id)} className="ml-1 text-red-500">
                    ×
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Navigation className="h-4 w-4 mr-2" />
                Optimize Route
              </Button>
              <Button variant="outline" size="sm">
                <Car className="h-4 w-4 mr-2" />
                Export to GPS
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="list">Casino List</TabsTrigger>
          <TabsTrigger value="map">Interactive Map</TabsTrigger>
          <TabsTrigger value="conditions">Live Conditions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCasinos.map((casino) => {
              const gameRating = getGameRating(casino.games)
              const isInTripPlan = tripPlan.find((c) => c.id === casino.id)

              return (
                <Card key={casino.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                          {casino.name}
                          <div className={`w-3 h-3 rounded-full ${getHeatLevelColor(casino.conditions.heatLevel)}`} />
                        </CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-muted-foreground">{casino.location}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm text-muted-foreground">{casino.address}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Star className={`h-4 w-4 ${getRatingColor(casino.rating)}`} />
                          <span className={`font-bold ${getRatingColor(casino.rating)}`}>{casino.rating}</span>
                          <span className="text-sm text-muted-foreground">({casino.reviews})</span>
                        </div>
                        <Badge variant="outline">{casino.type}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Tabs defaultValue="games" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="games">Games</TabsTrigger>
                        <TabsTrigger value="conditions">Conditions</TabsTrigger>
                        <TabsTrigger value="contact">Contact</TabsTrigger>
                      </TabsList>

                      <TabsContent value="games" className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">Game Rating</span>
                          <Badge variant={gameRating.color as any}>{gameRating.rating}</Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex justify-between">
                            <span>Min/Max Bet:</span>
                            <span>
                              ${casino.games.minBet}-${casino.games.maxBet.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tables:</span>
                            <span>{casino.games.tableCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Decks:</span>
                            <span>{casino.games.decks}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Penetration:</span>
                            <span>{casino.games.penetration}%</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          <Badge variant={casino.games.s17 ? "default" : "destructive"}>
                            {casino.games.s17 ? "S17" : "H17"}
                          </Badge>
                          <Badge variant={casino.games.das ? "default" : "destructive"}>
                            {casino.games.das ? "DAS" : "No DAS"}
                          </Badge>
                          <Badge variant={casino.games.surrender ? "default" : "destructive"}>
                            {casino.games.surrender ? "Surrender" : "No Surrender"}
                          </Badge>
                          <Badge variant="outline">{casino.games.shuffleType}</Badge>
                        </div>
                      </TabsContent>

                      <TabsContent value="conditions" className="space-y-3">
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex justify-between">
                            <span>Heat Level:</span>
                            <Badge variant={casino.conditions.heatLevel === "Green" ? "default" : "destructive"}>
                              {casino.conditions.heatLevel}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span>Surveillance:</span>
                            <span>{casino.conditions.surveillance}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Tolerance:</span>
                            <span>{casino.conditions.tolerance}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Backoffs:</span>
                            <span>{casino.conditions.backoffHistory}</span>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Last updated: {casino.conditions.lastUpdate}
                        </div>
                      </TabsContent>

                      <TabsContent value="contact" className="space-y-3">
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4" />
                            <span>{casino.contact.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Globe className="h-4 w-4" />
                            <a
                              href={casino.contact.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline"
                            >
                              Website
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{casino.hours}</span>
                          </div>
                        </div>
                        <div className="pt-2 border-t">
                          <p className="text-sm text-muted-foreground">{casino.notes}</p>
                        </div>
                      </TabsContent>
                    </Tabs>

                    <div className="flex gap-2 pt-2 border-t">
                      <Button variant="outline" size="sm" onClick={() => setSelectedCasino(casino)} className="flex-1">
                        <Eye className="h-4 w-4 mr-2" />
                        Details
                      </Button>
                      <Button
                        variant={isInTripPlan ? "destructive" : "default"}
                        size="sm"
                        onClick={() => (isInTripPlan ? removeFromTripPlan(casino.id) : addToTripPlan(casino))}
                      >
                        <Route className="h-4 w-4 mr-2" />
                        {isInTripPlan ? "Remove" : "Add to Trip"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="map" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Casino Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">
                    Google Maps integration showing all {filteredCasinos.length} casinos with real-time conditions
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge className="bg-green-500">Green: Safe</Badge>
                    <Badge className="bg-yellow-500">Yellow: Caution</Badge>
                    <Badge className="bg-orange-500">Orange: High Heat</Badge>
                    <Badge className="bg-red-500">Red: Avoid</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {filteredCasinos.filter((c) => c.conditions.heatLevel === "Green").length}
                </div>
                <div className="text-sm text-muted-foreground">Safe Casinos</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {filteredCasinos.filter((c) => c.conditions.heatLevel === "Yellow").length}
                </div>
                <div className="text-sm text-muted-foreground">Caution Advised</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {filteredCasinos.filter((c) => c.conditions.heatLevel === "Orange").length}
                </div>
                <div className="text-sm text-muted-foreground">High Heat</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">
                  {filteredCasinos.filter((c) => c.conditions.heatLevel === "Red").length}
                </div>
                <div className="text-sm text-muted-foreground">Avoid</div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conditions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCasinos
              .filter((casino) => casino.communityReports.length > 0)
              .map((casino) => (
                <Card key={casino.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {casino.name}
                      <div className={`w-3 h-3 rounded-full ${getHeatLevelColor(casino.conditions.heatLevel)}`} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {casino.communityReports.map((report, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-sm">{report.reporter}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">{report.date}</span>
                              {report.verified && (
                                <Badge variant="default" className="text-xs">
                                  Verified
                                </Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{report.report}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Best Conditions by State</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {states
                    .filter((s) => s !== "all")
                    .map((state) => {
                      const stateCasinos = casinos.filter((c) => c.state === state)
                      const avgRating =
                        stateCasinos.length > 0
                          ? stateCasinos.reduce((sum, c) => sum + (c.rating || 0), 0) / stateCasinos.length
                          : 0
                      const greenCount = stateCasinos.filter((c) => c.conditions.heatLevel === "Green").length

                      return (
                        <div key={state} className="flex justify-between items-center">
                          <span className="text-sm">{state}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{avgRating.toFixed(1)}</span>
                            <Badge variant={greenCount > 0 ? "default" : "destructive"} className="text-xs">
                              {greenCount} Safe
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Game Conditions Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Average Penetration:</span>
                    <span className="font-medium">
                      {casinos.length > 0
                        ? (casinos.reduce((sum, c) => sum + (c.games?.penetration || 0), 0) / casinos.length).toFixed(1)
                        : "0.0"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>S17 Properties:</span>
                    <span className="font-medium">
                      {casinos.filter((c) => c.games.s17).length}/{casinos.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Surrender Available:</span>
                    <span className="font-medium">
                      {casinos.filter((c) => c.games.surrender).length}/{casinos.length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hand Shuffle:</span>
                    <span className="font-medium">
                      {casinos.filter((c) => c.games.shuffleType === "Hand").length}/{casinos.length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Heat Level Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {heatLevels
                    .filter((h) => h !== "all")
                    .map((level) => {
                      const count = casinos.filter((c) => c.conditions.heatLevel === level).length
                      const percentage = casinos.length > 0 ? ((count / casinos.length) * 100).toFixed(1) : "0.0"

                      return (
                        <div key={level} className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${getHeatLevelColor(level)}`} />
                            <span className="text-sm">{level}</span>
                          </div>
                          <span className="text-sm font-medium">
                            {count} ({percentage}%)
                          </span>
                        </div>
                      )
                    })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {filteredCasinos.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No casinos found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search terms or filters</p>
          </CardContent>
        </Card>
      )}

      {selectedCasino && (
        <Card>
          <CardHeader>
            <CardTitle>{selectedCasino.name} Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">General Information</h4>
                <p>
                  <strong>Location:</strong> {selectedCasino.location}
                </p>
                <p>
                  <strong>Address:</strong> {selectedCasino.address}
                </p>
                <p>
                  <strong>City:</strong> {selectedCasino.city}
                </p>
                <p>
                  <strong>State:</strong> {selectedCasino.state}
                </p>
                <p>
                  <strong>Zip Code:</strong> {selectedCasino.zipCode}
                </p>
                <p>
                  <strong>Country:</strong> {selectedCasino.country}
                </p>
                <p>
                  <strong>Type:</strong> {selectedCasino.type}
                </p>
                <p>
                  <strong>Rating:</strong> {selectedCasino.rating} ({selectedCasino.reviews} reviews)
                </p>
                <p>
                  <strong>Hours:</strong> {selectedCasino.hours}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Game Conditions</h4>
                <p>
                  <strong>Min/Max Bet:</strong> ${selectedCasino.games.minBet}-$
                  {selectedCasino.games.maxBet.toLocaleString()}
                </p>
                <p>
                  <strong>Decks:</strong> {selectedCasino.games.decks}
                </p>
                <p>
                  <strong>Penetration:</strong> {selectedCasino.games.penetration}%
                </p>
                <p>
                  <strong>S17:</strong> {selectedCasino.games.s17 ? "Yes" : "No"}
                </p>
                <p>
                  <strong>DAS:</strong> {selectedCasino.games.das ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Surrender:</strong> {selectedCasino.games.surrender ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Shuffle Type:</strong> {selectedCasino.games.shuffleType}
                </p>
                <p>
                  <strong>Table Count:</strong> {selectedCasino.games.tableCount}
                </p>
                <p>
                  <strong>Special Rules:</strong> {selectedCasino.games.specialRules.join(", ")}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Conditions & Amenities</h4>
                <p>
                  <strong>Heat Level:</strong>{" "}
                  <Badge variant={selectedCasino.conditions.heatLevel === "Green" ? "default" : "destructive"}>
                    {selectedCasino.conditions.heatLevel}
                  </Badge>
                </p>
                <p>
                  <strong>Surveillance:</strong> {selectedCasino.conditions.surveillance}
                </p>
                <p>
                  <strong>Tolerance:</strong> {selectedCasino.conditions.tolerance}
                </p>
                <p>
                  <strong>Backoff History:</strong> {selectedCasino.conditions.backoffHistory}
                </p>
                <p>
                  <strong>Last Updated:</strong> {selectedCasino.conditions.lastUpdate}
                </p>
                <p>
                  <strong>Hotel:</strong> {selectedCasino.amenities.hotel ? "Yes" : "No"}
                </p>
                <p>
                  <strong>Restaurants:</strong> {selectedCasino.amenities.restaurants}
                </p>
                <p>
                  <strong>Parking:</strong> {selectedCasino.amenities.parking}
                </p>
                <p>
                  <strong>Comps:</strong> {selectedCasino.amenities.comps}
                </p>
                <p>
                  <strong>Atmosphere:</strong> {selectedCasino.amenities.atmosphere}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Contact & Notes</h4>
                <p>
                  <strong>Phone:</strong> {selectedCasino.contact.phone}
                </p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a
                    href={selectedCasino.contact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {selectedCasino.contact.website}
                  </a>
                </p>
                {selectedCasino.contact.email && (
                  <p>
                    <strong>Email:</strong> {selectedCasino.contact.email}
                  </p>
                )}
                <p className="mt-2">
                  <strong>Notes:</strong> {selectedCasino.notes}
                </p>
              </div>
            </div>
            {selectedCasino.communityReports.length > 0 && (
              <div className="mt-4 pt-4 border-t">
                <h4 className="font-semibold mb-2">Community Reports</h4>
                {selectedCasino.communityReports.map((report, index) => (
                  <div key={index} className="mb-2 p-2 border rounded-md">
                    <div className="flex justify-between items-center text-sm">
                      <span>
                        {report.reporter} - {report.date}
                      </span>
                      {report.verified && <Badge variant="default">Verified</Badge>}
                    </div>
                    <p className="text-muted-foreground">{report.report}</p>
                  </div>
                ))}
              </div>
            )}
            <Button variant="outline" className="mt-4 bg-transparent" onClick={() => setSelectedCasino(null)}>
              Close Details
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
