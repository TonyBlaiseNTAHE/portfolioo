import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ntahe tony blaise | Software Engineer",
  description: "Portfolio of a software engineering graduate specializing in web development, backend systems, AI integrations, and cloud-native engineering.",
  metadataBase: new URL("https://ntahetonyblaise.dev"),
  openGraph: {
    title: "Ntahe tony blaise | Software Engineer",
    description: "Modern portfolio for a software engineer ready for international scholarships, internships, and high-impact roles.",
    type: "website",
    url: "https://ntahetonyblaise.dev",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
