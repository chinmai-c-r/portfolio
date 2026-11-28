import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./_common/providers/theme-provider";

export const metadata: Metadata = {
  title: "Chinmai C R | Software Development Engineer @ Autodesk",
  description:
    "Chinmai C R: Software Development Engineer at Autodesk. Full-stack engineer with 6+ years of experience across startups and enterprise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body className="relative">
        <ThemeProvider
          attribute="class"
          disableTransitionOnChange
          themes={["light", "dark"]}
          defaultTheme="dark"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
