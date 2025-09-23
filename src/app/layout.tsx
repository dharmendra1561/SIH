import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { AuthProvider } from "@/contexts/auth-context";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "CMLRE - Centre for Marine Living Resources and Ecology",
  description: "AI-powered platform for sustainable marine research and ocean data analysis. Explore datasets, visualizations, and taxonomic information for marine biodiversity conservation.",
  keywords: ["marine research", "ocean data", "AI", "sustainability", "biodiversity", "taxonomy", "eDNA"],
  authors: [{ name: "CMLRE" }],
  openGraph: {
    title: "CMLRE - Marine Research Platform",
    description: "AI-powered platform for sustainable marine research and ocean data analysis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased min-h-screen bg-background`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <div className="flex flex-col min-h-screen">
              <Navigation />
              <main className="flex-1 pt-16">
                {children}
              </main>
              <Footer />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
