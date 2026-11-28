import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { THEME_COLORS, useThemeStore, type ThemeColor } from "../../stores/useThemeStore";

const swatch: Record<ThemeColor, string> = {
  zinc: "bg-zinc-950",
  gray: "bg-gray-500",
  rose: "bg-rose-500",
  orange: "bg-orange-500",
  green: "bg-green-500",
  blue: "bg-blue-500",
  cyan: "bg-cyan-500",
  yellow: "bg-yellow-500",
  violet: "bg-violet-400",
};

const colors = THEME_COLORS.map((name) => ({
  name: name.charAt(0).toUpperCase() + name.slice(1),
  value: swatch[name],
  id: name,
}));

const radiusOptions = [0, 0.3, 0.5, 0.75, 1.0];

export default function ThemeManager() {
  const { setTheme } = useTheme();
  const {
    baseColor,
    baseRadius,
    baseMode,
    setBaseColor,
    setBaseMode,
    setBaseRadius,
  } = useThemeStore();

  function setMode(mode: typeof baseMode) {
    setTheme(mode);
    setBaseMode(mode);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Theme Customizer</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Color</h3>
          <div className="grid grid-cols-3 gap-2">
            {colors.map((color) => (
              <Button
                key={color.id}
                variant="outline"
                className={`flex items-center justify-start space-x-2 ${
                  baseColor === color.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setBaseColor(color.id)}
              >
                <div className={`h-4 w-4 rounded-full ${color.value}`} />
                <span>{color.name}</span>
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-lg font-semibold">Radius</h3>
          <div className="flex space-x-2">
            {radiusOptions.map((radius) => (
              <Button
                key={radius}
                variant="outline"
                className={baseRadius === radius ? "ring-2 ring-primary" : ""}
                onClick={() => setBaseRadius(radius)}
              >
                {radius}
              </Button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-lg font-semibold">Mode</h3>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              className={`flex items-center space-x-2 ${
                baseMode === "light" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setMode("light")}
            >
              <Sun className="h-4 w-4" />
              <span>Light</span>
            </Button>
            <Button
              variant="outline"
              className={`flex items-center space-x-2 ${
                baseMode === "dark" ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setMode("dark")}
            >
              <Moon className="h-4 w-4" />
              <span>Dark</span>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
