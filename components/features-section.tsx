import { Server, Activity, Database, RefreshCw, Headphones, XCircle, Key, Lock, Settings } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-32" id="features">
      <div className="mx-auto max-w-5xl px-6">
        {/* What you're actually getting */}
        <div className="mb-24">
          <h2 className="text-center text-3xl font-semibold md:text-4xl mb-4">
            What you&apos;re actually getting
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            No fluff. Here&apos;s exactly what we provide with your managed instance.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Server className="h-6 w-6" />}
              title="Managed VM hosting"
              description="We deploy + maintain the instance"
            />
            <FeatureCard
              icon={<Activity className="h-6 w-6" />}
              title="Monitoring + auto-restart"
              description="Prevents silent downtime"
            />
            <FeatureCard
              icon={<Database className="h-6 w-6" />}
              title="Backups + logs"
              description="So recovery is quick"
            />
            <FeatureCard
              icon={<RefreshCw className="h-6 w-6" />}
              title="Safe update flow"
              description="Avoid random breaks"
            />
            <FeatureCard
              icon={<Headphones className="h-6 w-6" />}
              title="Best-effort support"
              description="When upstream platforms change things"
            />
          </div>
        </div>

        {/* What you don't need to worry about + What you control */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* What you don't need to worry about */}
          <div className="rounded-3xl bg-foreground p-8 text-background">
            <h3 className="text-2xl font-semibold mb-6">
              What you don&apos;t need to worry about
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-background/80">No lock-in platform</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-background/80">No forced AI billing</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background/10">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <span className="text-background/80">No &ldquo;figure it out yourself&rdquo; docs</span>
              </div>
            </div>
          </div>

          {/* What you control */}
          <div className="rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 p-8 text-white">
            <h3 className="text-2xl font-semibold mb-6">
              What you control
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Key className="h-5 w-5 text-white" />
                </div>
                <span className="text-white/90">Your AI keys</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Lock className="h-5 w-5 text-white" />
                </div>
                <span className="text-white/90">Your instance and data boundaries</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Settings className="h-5 w-5 text-white" />
                </div>
                <span className="text-white/90">What the bot is allowed to do</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group rounded-2xl border bg-card p-6 transition-all hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white transition-transform group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
