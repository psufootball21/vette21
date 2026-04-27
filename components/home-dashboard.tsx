"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Brain,
  Target,
  TrendingUp,
  Zap,
  BookOpen,
  DollarSign,
  Shield,
  Trophy,
  Lightbulb,
  BarChart,
  Users,
  CheckCircle,
} from "lucide-react"

interface HomeDashboardProps {
  onNavigate: (tab: string) => void
}

export default function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const features = [
    {
      icon: Brain,
      title: "Master Card Counting",
      description: "Learn the Hi-Lo system with interactive training",
      color: "text-blue-500",
      tab: "counting",
    },
    {
      icon: Target,
      title: "Perfect Your Strategy",
      description: "Practice basic strategy and deviations",
      color: "text-green-500",
      tab: "simulator",
    },
    {
      icon: TrendingUp,
      title: "Track Your Progress",
      description: "Monitor sessions and analyze your performance",
      color: "text-purple-500",
      tab: "sessions",
    },
    {
      icon: DollarSign,
      title: "Optimize Betting",
      description: "Calculate optimal bet spreads and bankroll",
      color: "text-yellow-500",
      tab: "betting",
    },
  ]

  const benefits = [
    {
      icon: Zap,
      title: "Gain an Edge",
      description: "Learn proven advantage play techniques used by professional players",
    },
    {
      icon: Shield,
      title: "Risk Management",
      description: "Master bankroll management to minimize variance and protect your funds",
    },
    {
      icon: Trophy,
      title: "Beat the House",
      description: "Apply mathematical strategies that give you a proven edge over the casino",
    },
    {
      icon: BarChart,
      title: "Data-Driven Decisions",
      description: "Make informed betting decisions based on true count and expected value",
    },
  ]

  const learningPath = [
    { step: 1, title: "Learn Hi-Lo Counting", description: "Master the most popular card counting system" },
    { step: 2, title: "Perfect Basic Strategy", description: "Memorize optimal play for every situation" },
    { step: 3, title: "Practice Deviations", description: "Learn when to deviate based on the count" },
    { step: 4, title: "Apply in Simulator", description: "Test your skills in realistic scenarios" },
    { step: 5, title: "Track Real Sessions", description: "Monitor your progress and refine your game" },
  ]

  const tips = [
    {
      icon: Lightbulb,
      title: "Start with Basic Strategy",
      description:
        "Master perfect basic strategy before attempting to count cards. This alone reduces the house edge to ~0.5%.",
    },
    {
      icon: BookOpen,
      title: "Practice Daily",
      description: "Consistent practice is key. Spend 15-30 minutes daily to build muscle memory and speed.",
    },
    {
      icon: Users,
      title: "Manage Your Bankroll",
      description:
        "Never risk more than 1-2% of your bankroll on a single hand. Proper bankroll management is crucial.",
    },
    {
      icon: CheckCircle,
      title: "Stay Disciplined",
      description: "Stick to your strategy and betting spread. Emotions and intuition are your enemy at the tables.",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Blackjack Pro Toolkit
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Master card counting, perfect your strategy, and gain a mathematical edge over the casino with professional
          advantage play tools.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Button size="lg" onClick={() => onNavigate("simulator")} className="gap-2">
            <Target className="h-5 w-5" />
            Start Training
          </Button>
          <Button size="lg" variant="outline" onClick={() => onNavigate("counting")} className="gap-2">
            <Brain className="h-5 w-5" />
            Learn Counting
          </Button>
        </div>
      </div>

      {/* Key Features */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Zap className="h-6 w-6 text-yellow-500" />
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => onNavigate(feature.tab)}
            >
              <CardHeader>
                <feature.icon className={`h-8 w-8 ${feature.color} mb-2`} />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Benefits */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Trophy className="h-6 w-6 text-yellow-500" />
          Why Use This Software?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <benefit.icon className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <CardTitle className="text-lg mb-2">{benefit.title}</CardTitle>
                    <CardDescription className="text-base">{benefit.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Learning Path */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-blue-500" />
          Your Learning Path
        </h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {learningPath.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <Badge variant="outline" className="flex-shrink-0 h-8 w-8 flex items-center justify-center text-lg">
                    {item.step}
                  </Badge>
                  <div>
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tips */}
      <div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          Pro Tips for Success
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tips.map((tip, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-3">
                  <tip.icon className="h-6 w-6 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <CardTitle className="text-lg mb-2">{tip.title}</CardTitle>
                    <CardDescription className="text-base">{tip.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-blue-500/20">
        <CardContent className="pt-6 text-center space-y-4">
          <h2 className="text-2xl font-bold">Ready to Beat the House?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Start your journey to becoming a professional advantage player. With dedication and practice, you can master
            the skills needed to consistently win at blackjack.
          </p>
          <Button size="lg" onClick={() => onNavigate("simulator")} className="gap-2">
            <Target className="h-5 w-5" />
            Begin Training Now
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
