import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-16 md:py-32 bg-foreground text-background">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <div className="mb-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600">
            <Calendar className="h-8 w-8 text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-bold md:text-5xl mb-6">
          Ready to get your virtual employee?
        </h2>

        <p className="text-xl text-background/60 mb-10 max-w-2xl mx-auto">
          We&apos;ll map your needs → recommend a setup → send a quote.
        </p>

        <Button
          size="lg"
          className="rounded-full bg-background text-foreground hover:bg-background/90 px-10 py-7 text-lg"
        >
          Book a Call
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>

        <p className="mt-6 text-sm text-background/40">
          Tell us what you want it to do. We&apos;ll recommend a setup and share a quote.
        </p>
      </div>
    </section>
  );
}
