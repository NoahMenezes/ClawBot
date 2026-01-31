export default function FAQs() {
  return (
    <section className="scroll-py-16 py-16 md:scroll-py-32 md:py-32" id="faq">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-y-12 px-2 lg:[grid-template-columns:1fr_auto]">
          <div className="text-center lg:text-left">
            <h2 className="mb-4 text-3xl font-semibold md:text-4xl">
              Frequently <br className="hidden lg:block" /> Asked <br className="hidden lg:block" />
              Questions
            </h2>
            <p className="text-muted-foreground">Everything you need to know before getting started</p>
          </div>

          <div className="divide-y divide-dashed sm:mx-auto sm:max-w-lg lg:mx-0">
            <div className="pb-6">
              <h3 className="font-medium">Is this official OpenClaw/Moltbot hosting?</h3>
              <p className="text-muted-foreground mt-4">
                No. Wibble Labs provides managed hosting + setup as an agency service.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Do you provide AI usage / tokens?</h3>
              <p className="text-muted-foreground mt-4">
                No. You bring your own AI keys (OpenAI/Anthropic/etc.). No lock-in.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Do you support WhatsApp?</h3>
              <p className="text-muted-foreground mt-4">
                Yes, if WhatsApp is part of your requirement. It&apos;s supported as a setup + maintenance service.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Do you guarantee uptime / SLA?</h3>
              <p className="text-muted-foreground mt-4">
                No formal SLA. It&apos;s best-effort + monitoring, because upstream platforms and providers can change unexpectedly. Our focus is fast recovery and stable setups.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">How long does setup take?</h3>
              <p className="text-muted-foreground mt-4">
                Typically 24–72 hours depending on channels, skills, and integrations.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Can teams use this or only solo founders?</h3>
              <p className="text-muted-foreground mt-4">
                Both. We can configure it for individuals, founders, ops, and small teams.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Can it do heavy automations / browser tasks?</h3>
              <p className="text-muted-foreground mt-4">
                Yes. For heavy tasks we recommend a separate worker so the main bot stays stable.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">What if I want custom skills or integrations?</h3>
              <p className="text-muted-foreground mt-4">
                We can build and plug in custom skills as part of the agency service.
              </p>
            </div>

            <div className="py-6">
              <h3 className="font-medium">Can I leave later?</h3>
              <p className="text-muted-foreground mt-4">
                Yes. No lock-in. We can hand over or help migrate your setup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
