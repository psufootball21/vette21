"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  Play,
  RotateCcw,
  Clock,
  Flame,
  Award,
  History,
  Trash2,
  ArrowRight,
} from "lucide-react"
import { useTrainingProgress, type TrainingSnapshot } from "@/hooks/use-training-progress"

interface HomeDashboardProps {
  onNavigate: (tab: string) => void
}

export default function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const {
    progress,
    isLoading,
    startTraining,
    restartTraining,
    deleteSnapshot,
    getAccuracy,
    getDaysSinceStart,
  } = useTrainingProgress()

  const [showRestartDialog, setShowRestartDialog] = useState(false)
  const [showProgressDialog, setShowProgressDialog] = useState(false)
  const [snapshotLabel, setSnapshotLabel] = useState("")
  const [saveOldData, setSaveOldData] = useState(true)

  const handleStartTraining = () => {
    startTraining()
    onNavigate("simulator")
  }

  const handleRestartTraining = () => {
    restartTraining(saveOldData, snapshotLabel || undefined)
    setShowRestartDialog(false)
    setSnapshotLabel("")
    onNavigate("simulator")
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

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
          {progress.isTraining ? (
            <>
              <Button size="lg" onClick={() => onNavigate("simulator")} className="gap-2">
                <Play className="h-5 w-5" />
                Continue Training
              </Button>
              <Button size="lg" variant="outline" onClick={() => setShowRestartDialog(true)} className="gap-2">
                <RotateCcw className="h-5 w-5" />
                Restart Training
              </Button>
            </>
          ) : (
            <Button size="lg" onClick={handleStartTraining} className="gap-2">
              <Target className="h-5 w-5" />
              Start Training
            </Button>
          )}
          <Button size="lg" variant="outline" onClick={() => onNavigate("counting")} className="gap-2">
            <Brain className="h-5 w-5" />
            Learn Counting
          </Button>
        </div>
      </div>

      {/* Training Progress Card - Only show if training has started */}
      {progress.isTraining && (
        <Card className="border-primary/30 bg-gradient-to-r from-primary/5 to-purple-500/5">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                <CardTitle>Your Training Progress</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setShowProgressDialog(true)} className="gap-2">
                <History className="h-4 w-4" />
                View History
              </Button>
            </div>
            <CardDescription>
              Training since {progress.startDate ? formatDate(progress.startDate) : "N/A"} ({getDaysSinceStart()} days)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center p-4 bg-background/50 rounded-lg">
                <div className="text-3xl font-bold text-primary">{progress.currentStats.totalHands}</div>
                <div className="text-sm text-muted-foreground">Total Hands</div>
              </div>
              <div className="text-center p-4 bg-background/50 rounded-lg">
                <div className="text-3xl font-bold text-green-500">{getAccuracy()}%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center p-4 bg-background/50 rounded-lg">
                <div className="flex items-center justify-center gap-1">
                  <Flame className="h-5 w-5 text-orange-500" />
                  <span className="text-3xl font-bold text-orange-500">{progress.currentStats.streakDays}</span>
                </div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
              <div className="text-center p-4 bg-background/50 rounded-lg">
                <div className="flex items-center justify-center gap-1">
                  <Clock className="h-5 w-5 text-blue-500" />
                  <span className="text-3xl font-bold text-blue-500">
                    {Math.round(progress.currentStats.minutesTraining / 60 * 10) / 10}h
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">Hours Trained</div>
              </div>
            </div>

            {/* Skill Breakdown */}
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                Skill Breakdown
              </h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Basic Strategy</span>
                    <span>
                      {progress.currentStats.basicStrategyHands > 0
                        ? Math.round((progress.currentStats.basicStrategyCorrect / progress.currentStats.basicStrategyHands) * 100)
                        : 0}%
                    </span>
                  </div>
                  <Progress
                    value={
                      progress.currentStats.basicStrategyHands > 0
                        ? (progress.currentStats.basicStrategyCorrect / progress.currentStats.basicStrategyHands) * 100
                        : 0
                    }
                    className="h-2"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Deviations (I18 + Fab4)</span>
                    <span>
                      {progress.currentStats.deviationHands > 0
                        ? Math.round((progress.currentStats.deviationCorrect / progress.currentStats.deviationHands) * 100)
                        : 0}%
                    </span>
                  </div>
                  <Progress
                    value={
                      progress.currentStats.deviationHands > 0
                        ? (progress.currentStats.deviationCorrect / progress.currentStats.deviationHands) * 100
                        : 0
                    }
                    className="h-2"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Card Counting</span>
                    <span>
                      {progress.currentStats.countingDrills > 0
                        ? Math.round((progress.currentStats.countingCorrect / progress.currentStats.countingDrills) * 100)
                        : 0}%
                    </span>
                  </div>
                  <Progress
                    value={
                      progress.currentStats.countingDrills > 0
                        ? (progress.currentStats.countingCorrect / progress.currentStats.countingDrills) * 100
                        : 0
                    }
                    className="h-2"
                  />
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 flex gap-2 flex-wrap">
              <Button size="sm" onClick={() => onNavigate("simulator")} className="gap-2">
                <Target className="h-4 w-4" />
                Practice Strategy
              </Button>
              <Button size="sm" variant="outline" onClick={() => onNavigate("counting")} className="gap-2">
                <Brain className="h-4 w-4" />
                Counting Drill
              </Button>
              <Button size="sm" variant="outline" onClick={() => onNavigate("flashcards")} className="gap-2">
                <BookOpen className="h-4 w-4" />
                Flashcards
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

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
          {progress.isTraining ? (
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" onClick={() => onNavigate("simulator")} className="gap-2">
                <Play className="h-5 w-5" />
                Continue Training
              </Button>
              <Button size="lg" variant="outline" onClick={() => setShowRestartDialog(true)} className="gap-2">
                <RotateCcw className="h-5 w-5" />
                Restart Progress
              </Button>
            </div>
          ) : (
            <Button size="lg" onClick={handleStartTraining} className="gap-2">
              <Target className="h-5 w-5" />
              Begin Training Now
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Restart Training Dialog */}
      <Dialog open={showRestartDialog} onOpenChange={setShowRestartDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restart Training Progress</DialogTitle>
            <DialogDescription>
              This will reset your current training stats. You can save your current progress to compare later.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="saveOldData"
                checked={saveOldData}
                onChange={(e) => setSaveOldData(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300"
              />
              <Label htmlFor="saveOldData">Save current progress for comparison</Label>
            </div>
            {saveOldData && (
              <div className="space-y-2">
                <Label htmlFor="snapshotLabel">Label for this training period (optional)</Label>
                <Input
                  id="snapshotLabel"
                  placeholder="e.g., First Month Training"
                  value={snapshotLabel}
                  onChange={(e) => setSnapshotLabel(e.target.value)}
                />
              </div>
            )}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Current Stats to Save:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>Total Hands: {progress.currentStats.totalHands}</div>
                <div>Accuracy: {getAccuracy()}%</div>
                <div>Sessions: {progress.currentStats.sessionsCompleted}</div>
                <div>Training Time: {Math.round(progress.currentStats.minutesTraining / 60 * 10) / 10}h</div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRestartDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleRestartTraining} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Restart Training
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Progress History Dialog */}
      <Dialog open={showProgressDialog} onOpenChange={setShowProgressDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Training History</DialogTitle>
            <DialogDescription>
              Compare your progress across different training periods
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Current Progress */}
            <Card className="border-primary">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Badge className="bg-primary">Current</Badge>
                    Active Training
                  </CardTitle>
                  <span className="text-sm text-muted-foreground">
                    Started {progress.startDate ? formatDate(progress.startDate) : "N/A"}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">{progress.currentStats.totalHands}</div>
                    <div className="text-xs text-muted-foreground">Hands</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-500">{getAccuracy()}%</div>
                    <div className="text-xs text-muted-foreground">Accuracy</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {progress.currentStats.basicStrategyHands > 0
                        ? Math.round((progress.currentStats.basicStrategyCorrect / progress.currentStats.basicStrategyHands) * 100)
                        : 0}%
                    </div>
                    <div className="text-xs text-muted-foreground">Basic</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {progress.currentStats.deviationHands > 0
                        ? Math.round((progress.currentStats.deviationCorrect / progress.currentStats.deviationHands) * 100)
                        : 0}%
                    </div>
                    <div className="text-xs text-muted-foreground">Deviations</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{progress.currentStats.sessionsCompleted}</div>
                    <div className="text-xs text-muted-foreground">Sessions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{Math.round(progress.currentStats.minutesTraining / 60 * 10) / 10}h</div>
                    <div className="text-xs text-muted-foreground">Time</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Previous Snapshots */}
            {progress.snapshots.length > 0 ? (
              <>
                <h3 className="font-semibold flex items-center gap-2 mt-6">
                  <History className="h-5 w-5" />
                  Previous Training Periods
                </h3>
                {progress.snapshots.map((snapshot: TrainingSnapshot) => (
                  <Card key={snapshot.id} className="border-muted">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{snapshot.label}</CardTitle>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">{formatDate(snapshot.date)}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteSnapshot(snapshot.id)}
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">{snapshot.stats.totalHands}</div>
                          <div className="text-xs text-muted-foreground">Hands</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-green-500">{snapshot.stats.accuracy}%</div>
                          <div className="text-xs text-muted-foreground">Accuracy</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{snapshot.stats.basicStrategyAccuracy}%</div>
                          <div className="text-xs text-muted-foreground">Basic</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{snapshot.stats.deviationAccuracy}%</div>
                          <div className="text-xs text-muted-foreground">Deviations</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{snapshot.stats.sessionsCompleted}</div>
                          <div className="text-xs text-muted-foreground">Sessions</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">{snapshot.stats.hoursTraining}h</div>
                          <div className="text-xs text-muted-foreground">Time</div>
                        </div>
                      </div>
                      {/* Comparison arrows */}
                      {progress.currentStats.totalHands > 0 && (
                        <div className="mt-4 pt-4 border-t flex items-center justify-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <ArrowRight className="h-4 w-4" />
                            <span>
                              Accuracy: 
                              <span className={getAccuracy() >= snapshot.stats.accuracy ? "text-green-500 ml-1" : "text-red-500 ml-1"}>
                                {getAccuracy() >= snapshot.stats.accuracy ? "+" : ""}
                                {getAccuracy() - snapshot.stats.accuracy}%
                              </span>
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span>
                              Hands: 
                              <span className="text-blue-500 ml-1">
                                +{progress.currentStats.totalHands - snapshot.stats.totalHands}
                              </span>
                            </span>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <History className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No previous training periods saved.</p>
                <p className="text-sm">When you restart training, you can save your progress for comparison.</p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button onClick={() => setShowProgressDialog(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
