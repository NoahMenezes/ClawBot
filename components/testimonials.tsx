export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Clients have to say</h2>
          <p className="text-muted-foreground mt-4">Real feedback from real people who got their virtual employee running</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Testimonial 1 */}
          <div className="rounded-2xl border bg-card p-6">
            <blockquote>
              <p className="text-lg font-medium leading-relaxed">
                &ldquo;We wanted OpenClaw, not a DevOps side-quest. This just worked.&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-violet-600 font-semibold">
                  FD
                </div>
                <div>
                  <cite className="not-italic font-medium">— Founder</cite>
                </div>
              </div>
            </blockquote>
          </div>

          {/* Testimonial 2 */}
          <div className="rounded-2xl border bg-card p-6">
            <blockquote>
              <p className="text-lg font-medium leading-relaxed">
                &ldquo;The monitoring + quick fixes mattered more than the bot itself.&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold">
                  OA
                </div>
                <div>
                  <cite className="not-italic font-medium">— Ops / Admin</cite>
                </div>
              </div>
            </blockquote>
          </div>

          {/* Testimonial 3 */}
          <div className="rounded-2xl border bg-card p-6">
            <blockquote>
              <p className="text-lg font-medium leading-relaxed">
                &ldquo;We run automations without the whole system collapsing.&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-semibold">
                  GR
                </div>
                <div>
                  <cite className="not-italic font-medium">— Growth / RevOps</cite>
                </div>
              </div>
            </blockquote>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          (Replace with real client quotes as you collect them.)
        </p>
      </div>
    </section>
  );
}
