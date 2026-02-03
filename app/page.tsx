// app/page.tsx

import React from "react";
import Image from "next/image";

const PROFILE = {
  name: "Wilmer Juntado",
  title: "Remote Tech Support Assistant",
  // Place your uploaded photo at: /public/profile.jpg
  src: "/profile.jpg",
};

// Palette
const THEME = {
  forest: "#40513B", // primary
  olive: "#628141",  // secondary
  cream: "#E5D9B6",  // background
  orange: "#E67E22", // accent/CTA
};

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="max-w-5xl mx-auto px-6 py-14">
      <h2 className="text-2xl font-semibold mb-6" style={{ color: THEME.forest }}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Divider() {
  return (
    <div
      className="max-w-5xl mx-auto"
      style={{ borderTop: `1px solid rgba(64,81,59,0.18)` }}
    />
  );
}

function Card({
  title,
  subtitle,
  children,
  delayMs = 0,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  delayMs?: number;
}) {
  return (
    <div
      className="reveal rounded-xl p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
      style={{
        ["--d" as any]: `${delayMs}ms`,
        border: `1px solid rgba(64,81,59,0.18)`,
        background: "rgba(255,255,255,0.92)",
      }}
    >
      {title ? (
        <div className="mb-4">
          <h3 className="text-lg font-semibold" style={{ color: THEME.forest }}>
            {title}
          </h3>
          {subtitle ? (
            <p className="text-sm mt-1" style={{ color: "rgba(98,129,65,0.95)" }}>
              {subtitle}
            </p>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

function Badge({ children, delayMs = 0 }: { children: React.ReactNode; delayMs?: number }) {
  return (
    <span
      className="reveal inline-block rounded-full px-3 py-1 text-sm transition-transform duration-200 hover:-translate-y-0.5"
      style={{
        ["--d" as any]: `${delayMs}ms`,
        backgroundColor: "rgba(229,217,182,0.75)",
        border: "1px solid rgba(64,81,59,0.18)",
        color: THEME.forest,
      }}
    >
      {children}
    </span>
  );
}

function PricingCard({
  title,
  price,
  bullets,
  whoItsFor,
  delayMs = 0,
}: {
  title: string;
  price: string;
  whoItsFor: string;
  bullets: string[];
  delayMs?: number;
}) {
  return (
    <Card title={title} subtitle={whoItsFor} delayMs={delayMs}>
      <p className="text-2xl font-bold mb-4" style={{ color: THEME.forest }}>
        {price}
      </p>
      <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
        {bullets.map((b, i) => (
          <li key={i}>• {b}</li>
        ))}
      </ul>
    </Card>
  );
}

function StickyCta() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 px-6 py-4 sticky-enter"
      style={{
        backgroundColor: "rgba(229,217,182,0.92)",
        borderTop: "1px solid rgba(64,81,59,0.18)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
        <span className="font-medium" style={{ color: THEME.forest }}>
          If you meet the standards, apply.
        </span>
        <a
          href="#cta"
          className="rounded-lg px-5 py-2 text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            backgroundColor: THEME.orange,
            color: "#ffffff",
          }}
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="pb-28" style={{ backgroundColor: THEME.cream }}>
      {/* Animations + theme helpers (CSS-only, no client JS) */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .reveal, .sticky-enter { animation: none !important; transform: none !important; opacity: 1 !important; }
        }

        /* Page background accents (subtle, on-brand) */
        .bg-accent {
          background:
            radial-gradient(1100px 520px at 10% 0%, rgba(230,126,34,0.18), transparent 55%),
            radial-gradient(900px 420px at 92% 8%, rgba(98,129,65,0.16), transparent 52%),
            linear-gradient(180deg, rgba(229,217,182,1) 0%, rgba(255,255,255,0.95) 72%);
        }

        .reveal {
          opacity: 0;
          transform: translateY(10px);
          animation: reveal 700ms cubic-bezier(.2,.8,.2,1) forwards;
          animation-delay: var(--d, 0ms);
          will-change: transform, opacity;
        }

        @keyframes reveal {
          to { opacity: 1; transform: translateY(0); }
        }

        .sticky-enter {
          transform: translateY(12px);
          opacity: 0;
          animation: stickyIn 650ms cubic-bezier(.2,.8,.2,1) forwards;
          animation-delay: 350ms;
          will-change: transform, opacity;
        }

        @keyframes stickyIn {
          to { opacity: 1; transform: translateY(0); }
        }

        .avatar-ring {
          position: relative;
        }
        .avatar-ring:before {
          content: "";
          position: absolute;
          inset: -10px;
          border-radius: 20px;
          background: radial-gradient(closest-side, rgba(98,129,65,.22), transparent 70%);
          opacity: 0;
          animation: ring 900ms cubic-bezier(.2,.8,.2,1) forwards;
          animation-delay: 120ms;
        }
        @keyframes ring {
          to { opacity: 1; }
        }

        /* Focus ring to match palette */
        a:focus-visible, button:focus-visible, iframe:focus-visible {
          box-shadow: 0 0 0 2px rgba(98,129,65,0.35), 0 0 0 4px rgba(255,255,255,0.95);
          border-radius: 12px;
        }
      `}</style>

      <div className="bg-accent">
        {/* Hero */}
        <section className="max-w-5xl mx-auto px-6 pt-20 pb-16">
          <div className="grid md:grid-cols-[160px_1fr] gap-6 items-center">
            <div className="flex md:block gap-4 items-center">
              <div
                className="reveal avatar-ring relative h-24 w-24 md:h-36 md:w-36 overflow-hidden rounded-2xl shadow-sm"
                style={{
                  ["--d" as any]: "0ms",
                  border: "1px solid rgba(64,81,59,0.20)",
                  backgroundColor: "rgba(255,255,255,0.65)",
                }}
              >
                <Image
                  src={PROFILE.src}
                  alt={`${PROFILE.name} profile photo`}
                  fill
                  priority
                  sizes="(max-width: 768px) 96px, 144px"
                  className="object-cover"
                />
              </div>

              <div className="md:hidden">
                <p className="reveal text-xl font-semibold leading-tight" style={{ ["--d" as any]: "80ms", color: THEME.forest }}>
                  {PROFILE.name}
                </p>
                <p className="reveal text-sm" style={{ ["--d" as any]: "140ms", color: "rgba(98,129,65,0.95)" }}>
                  {PROFILE.title}
                </p>
              </div>
            </div>

            <div>
              <div className="hidden md:block mb-2">
                <p className="reveal text-xl font-semibold leading-tight" style={{ ["--d" as any]: "80ms", color: THEME.forest }}>
                  {PROFILE.name}
                </p>
                <p className="reveal text-sm" style={{ ["--d" as any]: "140ms", color: "rgba(98,129,65,0.95)" }}>
                  {PROFILE.title}
                </p>
              </div>

              <h1 className="reveal text-4xl font-bold mb-4" style={{ ["--d" as any]: "160ms", color: THEME.forest }}>
                Tech Support Assistant for teams that require clean tickets, real verification, and zero hand-holding
              </h1>
              <p className="reveal text-lg mb-6" style={{ ["--d" as any]: "220ms", color: "rgba(64,81,59,0.88)" }}>
                I’m not “available.” I’m accountable: correct triage, reproducible notes, verified closures, and escalation packets that
                don’t bounce back.
              </p>

              <div className="reveal flex gap-4 mb-6" style={{ ["--d" as any]: "280ms" }}>
                <a
                  href="#cta"
                  className="rounded-lg px-6 py-3 font-semibold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{ backgroundColor: THEME.orange, color: "#fff" }}
                >
                  Apply
                </a>
                <a
                  href="#proof"
                  className="rounded-lg px-6 py-3 font-semibold transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    border: "1px solid rgba(64,81,59,0.28)",
                    backgroundColor: "rgba(255,255,255,0.65)",
                    color: THEME.forest,
                  }}
                >
                  Proof
                </a>
              </div>

              <div className="flex gap-3 flex-wrap">
                <Badge delayMs={340}>SLA-aware behavior</Badge>
                <Badge delayMs={400}>No “guess fixes”</Badge>
                <Badge delayMs={460}>Reopen-resistant closures</Badge>
              </div>
            </div>
          </div>
        </section>

        <Divider />

        {/* 1 */}
        <Section title="Who I Help">
          <div className="grid md:grid-cols-2 gap-6">
            <Card title="Best fit (I will prioritize you)" subtitle="You want reliable support that follows process" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• You run a real ticket queue (not random DMs) and want consistent triage</li>
                <li>• You care about documentation quality, not just “closing fast”</li>
                <li>• You measure outcomes (reopen rate, backlog, first response, QA)</li>
                <li>• You expect proactive follow-up and clean handoffs across shifts</li>
              </ul>
            </Card>
            <Card title="Not a fit (please don’t apply)" subtitle="This saves both of us time" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• You want someone who “tries random steps until it works”</li>
                <li>• Your process is mostly calls/DMs with no ticket history</li>
                <li>• You expect 24/7 availability without defined shifts or priorities</li>
                <li>• You want shortcuts that bypass policy/security</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* 2 */}
        <Section title="Problems I Solve">
          <div className="grid md:grid-cols-2 gap-6">
            <Card title="Queue health + SLA risk" subtitle="Fix the operational leak first" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Backlog grows because triage is inconsistent or incomplete</li>
                <li>• Wrong category/priority hides real incidents until it’s late</li>
                <li>• Tickets bounce due to unclear next steps and missing context</li>
                <li>• Users bypass the desk because response/closure quality is unreliable</li>
              </ul>
            </Card>
            <Card title="Reopens + repeat incidents" subtitle="Stop doing the same fixes weekly" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Tickets reopen because closure wasn’t verified against the original task</li>
                <li>• Escalations fail because L1 notes don’t include diagnostics/evidence</li>
                <li>• Same issue repeats because successful fixes aren’t documented into KB/SOP</li>
                <li>• Users lose time because troubleshooting starts from zero every time</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* 3 */}
        <Section title="Services I Offer">
          <div className="grid md:grid-cols-2 gap-6">
            <Card title="L1/L2 triage + resolution" subtitle="Move tickets forward fast, correctly" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Ask targeted questions to establish scope/impact (no guesswork)</li>
                <li>• Apply safe troubleshooting steps and validate each change</li>
                <li>• Close only after the user confirms the task is working</li>
                <li>• Follow up when it matters (avoid silent failures)</li>
              </ul>
            </Card>
            <Card title="Escalation packets (the thing most L1s skip)" subtitle="Make L2/L3 faster by doing the basics right" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Repro steps, timestamps, environment context, error messages</li>
                <li>• What was tested, what changed, what didn’t</li>
                <li>• Clear “next ask” so it doesn’t bounce back to L1</li>
                <li>• Documentation that survives review/QA</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* 4 */}
        <Section id="proof" title="Proof / Samples">
          <div className="grid md:grid-cols-2 gap-6">
            <Card title='Scenario: “VPN connected but can’t reach internal apps”' subtitle="Enterprise-style isolation" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Confirm: one user vs many, device type, network type, time started</li>
                <li>• Isolate: DNS/routing vs permissions vs service-side outage signals</li>
                <li>• Outcome: restore access OR escalate with evidence + repro steps</li>
                <li>• Closure: verify user can reach the original internal resource</li>
              </ul>
            </Card>

            <Card title='Scenario: “Outlook prompts for password repeatedly”' subtitle="Reopen-proof closure" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Confirm: recent password change, MFA prompts, account lock signs</li>
                <li>• Validate: sign-in works where it should, sync status improves</li>
                <li>• If unresolved: capture exact prompts + timestamps for escalation</li>
                <li>• Convert final fix into KB note to prevent repeats</li>
              </ul>
            </Card>

            <Card title="What my ticket notes look like" subtitle="The standard I hold" delayMs={180}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Impact + scope (who/what/when)</li>
                <li>• Steps taken (ordered), result per step</li>
                <li>• Evidence (error text, screenshots if allowed, timestamps)</li>
                <li>• Next action + owner (no ambiguity)</li>
              </ul>
            </Card>

            <Card title="What you can measure after onboarding" subtitle="If you can’t measure it, it didn’t happen" delayMs={270}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Lower reopen rate (verification before closure)</li>
                <li>• Faster first response (triage discipline)</li>
                <li>• Cleaner queue (priority/category accuracy)</li>
                <li>• Fewer repeat incidents (KB conversion)</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* 5 */}
        <Section title="Process (How I Work)">
          <div className="grid md:grid-cols-2 gap-6">
            <Card title="1) Triage rules first" subtitle="Speed without chaos" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Clarify impact + scope fast</li>
                <li>• Set priority/category correctly so SLA work is visible</li>
                <li>• Confirm ownership and the next action before moving on</li>
              </ul>
            </Card>
            <Card title="2) Troubleshoot safely" subtitle="No policy-breaking hero moves" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Start with low-risk checks; validate after each step</li>
                <li>• Avoid changes that create new incidents without approval</li>
                <li>• Communicate clearly; users don’t guess what to click</li>
              </ul>
            </Card>
            <Card title="3) Close like an auditor will read it" subtitle="Because they might" delayMs={180}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Confirm the original task works (not just “error disappeared”)</li>
                <li>• Write a short closure summary that prevents reopens</li>
                <li>• Note any follow-up actions so nothing gets lost</li>
              </ul>
            </Card>
            <Card title="4) Escalate with a complete packet" subtitle="Make L2/L3 productive immediately" delayMs={270}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Repro steps + environment + timestamps</li>
                <li>• Diagnostic results + what was tried</li>
                <li>• Clear request (what you need from L2/L3)</li>
              </ul>
            </Card>
          </div>
        </Section>

        <Divider />

        {/* 6 */}
        <Section title="Rates / Packages">
          <div className="grid md:grid-cols-3 gap-6">
            <PricingCard
              title="Part-Time Support"
              whoItsFor="For teams that already have a process"
              price="$X / hour"
              bullets={[
                "Defined US shift coverage (no open-ended availability)",
                "Ticket/email/phone support with complete notes",
                "Daily handoff: open items + next actions + blockers",
                "Weekly report: trends + repeat-issue opportunities",
              ]}
              delayMs={0}
            />
            <PricingCard
              title="Full-Time Coverage"
              whoItsFor="For high-volume queues where quality matters"
              price="$X / month"
              bullets={[
                "Dedicated shift with SLA-aware handling",
                "Triage + resolution + escalation packets",
                "Reopen reduction via verification standards",
                "KB/SOP creation from repeat fixes (lightweight, practical)",
              ]}
              delayMs={90}
            />
            <PricingCard
              title="Trial Period"
              whoItsFor="For skeptical teams (prove it with numbers)"
              price="2–4 weeks"
              bullets={[
                "Baseline: backlog, reopen rate, first response time",
                "Targets: closure quality + triage consistency",
                "End report: what improved + what still leaks",
                "Clear go/no-go recommendation",
              ]}
              delayMs={180}
            />
          </div>
          <p className="reveal text-sm mt-6" style={{ ["--d" as any]: "260ms", color: "rgba(64,81,59,0.78)" }}>
            Aggressive filtering note: I’d rather be rejected early than underperform later. If you want “good enough,” hire cheaper.
          </p>
        </Section>

        <Divider />

        {/* 7 */}
        <Section id="cta" title="CTA (Apply)">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card title="Standards (read before applying)" subtitle="This is the filter" delayMs={0}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• You will write clear ticket notes (not one-liners)</li>
                <li>• You will verify resolution against the original task before closing</li>
                <li>• You will follow the queue process (no side-channel support)</li>
                <li>• You will work your agreed US shift reliably</li>
              </ul>
            </Card>
            <Card title="Hard “No” list" subtitle="If any apply, don’t submit" delayMs={90}>
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• You dislike documentation or see it as “extra work”</li>
                <li>• You often miss follow-ups or leave tickets hanging</li>
                <li>• You need constant supervision to stay productive</li>
                <li>• You can’t commit to a US time zone shift consistently</li>
              </ul>
            </Card>
          </div>

          <div className="reveal mb-5" style={{ ["--d" as any]: "160ms" }}>
            <Card title="Application instructions" subtitle="Follow these or you’ll be ignored">
              <ul className="space-y-2" style={{ color: "rgba(64,81,59,0.88)" }}>
                <li>• Answer in complete sentences (short is fine; vague is not)</li>
                <li>• When asked about troubleshooting, include steps + what you would check first</li>
                <li>• If you don’t meet the requirements, do not submit</li>
              </ul>
            </Card>
          </div>

          <div
            className="reveal w-full overflow-hidden rounded-xl"
            style={{
              ["--d" as any]: "220ms",
              border: "1px solid rgba(64,81,59,0.18)",
              backgroundColor: "rgba(255,255,255,0.95)",
            }}
          >
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSenAByqKcfFyPCVW25_zGEb7d3B02T_jZXXx_YGY280uFRdGg/viewform?embedded=true"
              width="100%"
              height="1040"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="Application Form"
            >
              Loading…
            </iframe>
          </div>
        </Section>

        <StickyCta />
      </div>
    </main>
  );
}
