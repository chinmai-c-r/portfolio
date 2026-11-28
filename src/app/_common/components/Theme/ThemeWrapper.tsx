"use client";

import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { normalizeThemeColor, useThemeStore } from "../../stores/useThemeStore";

interface ThemeWrapperProps extends React.ComponentProps<"div"> {
  defaultTheme?: string;
}

export function ThemeWrapper({
  defaultTheme,
  children,
  className,
}: ThemeWrapperProps) {
  const baseMode = useThemeStore((s) => s.baseMode);
  const storeColor = useThemeStore((s) => s.baseColor);
  const baseRadius = useThemeStore((s) => s.baseRadius);
  const setBaseColor = useThemeStore((s) => s.setBaseColor);
  const baseColor = defaultTheme
    ? normalizeThemeColor(defaultTheme)
    : normalizeThemeColor(storeColor);

  useEffect(() => {
    if (!defaultTheme && storeColor !== baseColor) {
      setBaseColor(baseColor);
    }
  }, [baseColor, defaultTheme, setBaseColor, storeColor]);

  return (
    <div
      className={cn(
        baseMode,
        `theme-${baseColor}`,
        "w-full",
        className
      )}
      style={
        {
          "--radius": `${defaultTheme ? 0.5 : baseRadius}rem`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
