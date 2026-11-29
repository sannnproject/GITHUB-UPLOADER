import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GithubProvider } from "@/lib/github-context";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "githubupps",
  description: "Upload files, folders, and ZIP archives directly to GitHub repositories without Git CLI.",
  manifest: "/manifest.json",
  openGraph: {
    title: "githubupps",
    description: "Upload files, folders, and ZIP archives directly to GitHub repositories without Git CLI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "githubupps",
    description: "Upload files, folders, and ZIP archives directly to GitHub repositories without Git CLI.",
  },
  icons: {
    icon: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192x192.png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "githubupps",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <GithubProvider>{children}</GithubProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
