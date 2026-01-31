import { Button } from "@/components/ui/button";
import { ArrowRight, Bot } from "lucide-react";
import Link from "next/link";

export default function FooterSection() {
  return (
    <footer className="bg-background border-t">
      {/* Final CTA */}
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2">Ready to get started?</h3>
            <p className="text-muted-foreground">
              Let&apos;s discuss your setup and get your virtual employee running.
            </p>
          </div>
          <Button
            size="lg"
            className="rounded-full bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-lg"
          >
            Book a Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Footer links */}
      <div className="border-t">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo / Company */}
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold">Wibble Labs</span>
            </Link>

            {/* Links */}
            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © 2025 Wibble Labs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
