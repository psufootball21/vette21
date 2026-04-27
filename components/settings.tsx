"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type ColorTheme = "classic-green" | "casino-blue" | "midnight-purple" | "vegas-red" | "royal-navy" | "emerald-felt"

const colorThemes: Record<
  ColorTheme,
  { background: string; felt: string; text: string; accent: string; name: string }
> = {
  "classic-green": {
    background: "from-green-800 to-green-900",
    felt: "bg-green-800",
    text: "text-green-100",
    accent: "border-yellow-400",
    name: "Classic Green",
  },
  "casino-blue": {
    background: "from-blue-800 to-blue-900",
    felt: "bg-blue-800",
    text: "text-blue-100",
    accent: "border-blue-400",
    name: "Casino Blue",
  },
  "midnight-purple": {
    background: "from-purple-800 to-purple-900",
    felt: "bg-purple-800",
    text: "text-purple-100",
    accent: "border-purple-400",
    name: "Midnight Purple",
  },
  "vegas-red": {
    background: "from-red-800 to-red-900",
    felt: "bg-red-800",
    text: "text-red-100",
    accent: "border-red-400",
    name: "Vegas Red",
  },
  "royal-navy": {
    background: "from-slate-800 to-slate-900",
    felt: "bg-slate-800",
    text: "text-slate-100",
    accent: "border-slate-400",
    name: "Royal Navy",
  },
  "emerald-felt": {
    background: "from-emerald-800 to-emerald-900",
    felt: "bg-emerald-800",
    text: "text-emerald-100",
    accent: "border-emerald-400",
    name: "Emerald Felt",
  },
}

interface SettingsProps {
  colorTheme: ColorTheme
  onThemeChange: (theme: ColorTheme) => void
}

export default function Settings({ colorTheme, onThemeChange }: SettingsProps) {
  // Validate colorTheme exists in colorThemes
  const currentTheme = colorThemes[colorTheme] || colorThemes["classic-green"]

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Table Color Theme */}
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Table Color Theme</h3>
              <p className="text-sm text-muted-foreground mb-4">Choose your preferred casino table color theme</p>
            </div>

            <RadioGroup value={colorTheme} onValueChange={(value) => onThemeChange(value as ColorTheme)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(Object.keys(colorThemes) as ColorTheme[]).map((themeKey) => {
                  const theme = colorThemes[themeKey]
                  return (
                    <div key={themeKey} className="relative">
                      <RadioGroupItem value={themeKey} id={themeKey} className="peer sr-only" />
                      <Label
                        htmlFor={themeKey}
                        className={`flex flex-col items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-primary peer-data-[state=checked]:border-primary peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary ${
                          colorTheme === themeKey ? "border-primary ring-2 ring-primary" : "border-gray-300"
                        }`}
                      >
                        <div className={`w-full h-24 rounded-md bg-gradient-to-br ${theme.background} mb-3`} />
                        <span className="font-semibold text-center">{theme.name}</span>
                      </Label>
                    </div>
                  )
                })}
              </div>
            </RadioGroup>
          </div>

          {/* Current Theme Preview */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Current Theme Preview</h3>
            <Card className={`bg-gradient-to-br ${currentTheme.background} text-white`}>
              <CardContent className="p-6">
                <div className="text-center">
                  <p className={`text-xl font-bold ${currentTheme.text}`}>{currentTheme.name}</p>
                  <p className="text-sm opacity-90 mt-2">This is how your table will look</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Settings Placeholder */}
          <div className="space-y-4 pt-6 border-t">
            <h3 className="text-lg font-semibold">Additional Settings</h3>
            <p className="text-sm text-muted-foreground">More settings options coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
