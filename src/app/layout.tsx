import type { Metadata } from "next";
import { Geist, Geist_Mono, Lexend } from "next/font/google";
import "./globals.css";

const lexend = Lexend({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jira",
  description: "This project is a Jira-inspired project management tool built with Next.js 15 (App Router), styled using Tailwind CSS, and powered by a PostgreSQL database via Prisma ORM.It enables teams to efficiently plan, track, and manage software projects through boards, issues, and sprints — similar to Jira.The app provides user authentication, project-based task organization, drag-and-drop task management, and real-time collaboration features, all optimized for speed and scalability.",
  icons: {
    icon: "/logo.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${lexend.className} ${lexend.style} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
