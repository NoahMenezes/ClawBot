import { AlertTriangle, CheckCircle2 } from "lucide-react";

const problems = [
  "Session drops",
  "Updates break configs",
  "Heavy tasks kill the server",
  "No alerts, no logs, no recovery plan",
];

const differentiators = [
  "We move fast",
  "Customize freely",
  "Don't force you into a rigid template",
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-16 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Why choose us?</h2>
        </div>

        <div className="rounded-3xl bg-card p-8 md:p-12 border">
          <p className="text-2xl md:text-3xl font-bold text-center mb-8">
            Because OpenClaw isn&apos;t the hard part.{" "}
            <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Reliability is.
            </span>
          </p>

          <p className="text-center text-muted-foreground mb-8">
            Most setups fail for boring reasons:
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {problems.map((problem, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/20"
              >
                <AlertTriangle className="h-5 w-5 text-red-500 flex-shrink-0" />
                <span className="text-foreground">{problem}</span>
              </div>
            ))}
          </div>

          <div className="border-t pt-8">
            <p className="text-lg text-center text-muted-foreground leading-relaxed mb-8">
              <span className="font-semibold text-foreground">We&apos;ve already fought those battles.</span>{" "}
              So instead of spending nights debugging &ldquo;why it stopped replying&rdquo;, you get a
              virtual employee that stays online—with people to call when things get messy.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {differentiators.map((diff, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-950/30 dark:to-indigo-950/30"
                >
                  <CheckCircle2 className="h-5 w-5 text-violet-600" />
                  <span className="text-foreground font-medium">{diff}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
