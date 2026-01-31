import { Server, Link, Zap, Shield, MessageSquare, Calendar, Search, PenTool, Workflow, Globe } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Server,
    title: "We deploy your instance",
    details: [
      "Provision a VM based on your workload",
      "Deploy OpenClaw/Moltbot/Clawdbot in a clean, maintainable setup",
      "Customise the functionality and setup according to your choice",
      "Configure stability defaults from day one",
    ],
  },
  {
    number: "02",
    icon: Link,
    title: "We connect your channels",
    details: ["WhatsApp", "Telegram", "Slack", "Discord", "Webhooks / custom routes"],
  },
  {
    number: "03",
    icon: Zap,
    title: "We enable popular skills (the \"crazy stuff\")",
    details: [
      "Inbox help (draft, summarize, reply suggestions)",
      "Calendar + reminders",
      "Research and summaries",
      "Content writing (posts, scripts, docs)",
      "Workflow automations (move info between tools)",
      "Browser-based tasks (optional heavy worker recommended)",
    ],
  },
  {
    number: "04",
    icon: Shield,
    title: "We monitor + maintain (best-effort)",
    details: [
      "Uptime monitoring, auto-restart",
      "Logs + backups",
      "Safe update assistance",
      "Troubleshooting when upstream platforms break things",
    ],
  },
];

const gradients = [
  "from-violet-500 to-purple-600",
  "from-blue-500 to-cyan-600",
  "from-amber-500 to-orange-600",
  "from-emerald-500 to-teal-600",
];

export default function ProcessSection() {
  return (
    <section className="py-16 md:py-32" id="process">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold md:text-4xl mb-4">What we exactly do</h2>
          <p className="text-muted-foreground">
            A clear, step-by-step process to get your virtual employee running
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-2xl border bg-card overflow-hidden transition-all hover:shadow-lg"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Step number and icon */}
                <div
                  className={`bg-gradient-to-br ${gradients[index]} p-8 lg:w-56 flex flex-col items-center justify-center`}
                >
                  <span className="text-4xl font-bold text-white/30 mb-2">{step.number}</span>
                  <step.icon className="h-10 w-10 text-white" />
                </div>

                {/* Content */}
                <div className="flex-1 p-8">
                  <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                  <ul className="space-y-2">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center gap-3 text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/50" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
