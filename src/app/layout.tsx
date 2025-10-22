import type { Metadata } from "next";
import { Lexend } from "next/font/google";
import "./globals.css";

import ConvexClientProvider from "./ConvexClientProvider";
import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "@/components/theme-provider";

const lexend = Lexend({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jira",
  description:
    "This project is a Jira-inspired project management tool built with Next.js 15 (App Router), styled using Tailwind CSS, and powered by a Convex database via Clerk auth.It enables teams to efficiently plan, track, and manage software projects through boards, issues, and sprints — similar to Jira.The app provides user authentication, project-based task organization, drag-and-drop task management, and real-time collaboration features, all optimized for speed and scalability.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body className={`${lexend.className} ${lexend.style} antialiased`}>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <ConvexClientProvider>{children}</ConvexClientProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
