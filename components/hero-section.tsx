"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";

const botNames = ["Moltbot", "OpenClaw", "Clawdbot"];

export default function HeroSection() {
  const [currentBot, setCurrentBot] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBot((prev) => (prev + 1) % botNames.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 text-center">
        {/* Bot Icon */}
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg">
          <Bot className="h-8 w-8 text-white" />
        </div>

        {/* Hero Headline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl">
          Get a Virtual Employee with{" "}
          <span className="relative inline-block">
            <span
              key={currentBot}
              className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 bg-clip-text text-transparent transition-all duration-500"
            >
              {botNames[currentBot]}
            </span>
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-xl font-medium text-foreground md:text-2xl">
          We host it. We connect it. We keep it running.
        </p>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          OpenClaw as a virtual employee, VM hosted, channels connected, top skills enabled, monitored, no lock-in. Bring your own AI keys.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="rounded-full bg-foreground px-8 py-6 text-lg text-background hover:bg-foreground/90"
          >
            Book a Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full px-8 py-6 text-lg"
          >
            See How It Works
          </Button>
        </div>

        {/* Microcopy */}
        <p className="mt-6 text-sm text-muted-foreground">
          Tell us what you want it to do. We&apos;ll recommend a setup and share a quote.
        </p>
      </div>
    </section>
  );
}
