"use client";
import { Hero } from "./_components/Hero";
import { Features } from "./_components/Features";
import { Navbar } from "./_components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Features />
    </div>
  );
}
