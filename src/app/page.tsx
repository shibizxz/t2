import Link from "next/link";
import { ArrowUpRight, Sparkles, WalletCards } from "lucide-react";
import { Footer } from "@/components/footer";
import { SectionShell } from "@/components/section-shell";
import { SiteHeader } from "@/components/site-header";
import { bookingChecklist, liveMetrics, processSteps, supportedFirms } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="shell">
      <div className="grid-fade fixed inset-0 opacity-40" />
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-20">
          <div className="max-w-3xl">
            <span className="eyebrow">
              <Sparkles size={14} />
              Challenge passing and funded account management
            </span>
            <h1 className="mt-5 text-[clamp(2.25rem,10vw,6rem)] font-semibold leading-[0.95] tracking-[-0.08em] sm:mt-7">
              Pass challenges. Manage funded accounts. Apply in minutes.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-muted sm:mt-6 sm:text-lg sm:leading-8">
              Choose a service, complete payment, and send your account details directly.
            </p>
            <div className="mt-7 grid gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:gap-4">
              <Link
                href="/apply"
                className="flex w-full items-center justify-center rounded-full border border-accent/30 bg-accent px-6 py-4 text-sm font-semibold text-[#052415] transition hover:-translate-y-0.5 sm:w-auto"
              >
                Apply Now
              </Link>
              <Link
                href="/contact"
                className="flex w-full items-center justify-center rounded-full border border-line bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10 sm:w-auto"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="glass rounded-[2rem] p-4 sm:rounded-[2.5rem] sm:p-6 lg:p-8">
            <div className="rounded-[1.5rem] border border-white/10 bg-[#091525] p-4 sm:rounded-[2rem] sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-accent">Booking setup</p>
                  <h2 className="mt-2 text-xl font-semibold sm:text-2xl">What clients send</h2>
                </div>
                <div className="rounded-full bg-accent/10 p-3 text-accent sm:p-3">
                  <WalletCards size={22} />
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:mt-7 sm:gap-4">
                {bookingChecklist.map((item, index) => (
                  <div key={item} className="rounded-[1.25rem] border border-line bg-white/[0.03] p-4 sm:rounded-[1.5rem] sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm uppercase tracking-[0.16em] text-muted">Field {index + 1}</p>
                        <p className="mt-2 text-lg font-semibold sm:mt-3 sm:text-xl">{item}</p>
                      </div>
                      <ArrowUpRight className="text-accent" />
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted sm:mt-3">Prepared in the form and sent after submission.</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SectionShell eyebrow="How It Works" title="Simple four-step process.">
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.id} className="glass rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-6">
                <p className="text-sm uppercase tracking-[0.18em] text-signal">{step.id}</p>
                <h3 className="mt-3 text-xl font-semibold sm:mt-4 sm:text-2xl">{step.title}</h3>
                <p className="mt-3 text-base leading-7 text-muted sm:mt-4">{step.text}</p>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell eyebrow="Supported Firms" title="Supported prop firms.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {supportedFirms.map((firm) => (
              <div key={firm} className="glass rounded-[1.5rem] px-6 py-5 text-lg font-medium">
                {firm}
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell eyebrow="UPI Payment" title="Pay first, then apply.">
          <div className="glass rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-center">
              <div>
                <h3 className="text-2xl font-semibold sm:text-3xl">UPI payment</h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-muted sm:mt-4">
                  Complete the payment, then submit your account details.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-accent/20 bg-accent/10 p-6">
                <p className="text-sm uppercase tracking-[0.16em] text-accent">UPI ID</p>
                <p className="mt-4 text-3xl font-semibold">sniperedge@upi</p>
                <p className="mt-3 text-sm leading-6 text-muted">After payment, use the Apply page to send details.</p>
              </div>
            </div>
          </div>
        </SectionShell>

        <SectionShell
          eyebrow="Contact"
          title="Ready to apply?"
          description="Choose a service, pay through UPI, and send your details directly."
        >
          <div className="glass flex flex-col items-start justify-between gap-5 rounded-[1.75rem] p-5 sm:gap-6 sm:rounded-[2rem] sm:p-8 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">Speak directly and keep the process simple.</h3>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted sm:mt-4">
                Clients can choose a service, complete payment, fill the form, and send the details directly on WhatsApp or email.
              </p>
            </div>
            <div className="grid w-full gap-3 sm:flex sm:w-auto sm:flex-wrap sm:gap-4">
              <Link href="/apply" className="flex w-full items-center justify-center rounded-full bg-accent px-5 py-3 font-semibold text-[#052415] sm:w-auto">
                Apply Now
              </Link>
              <a href="https://wa.me/919567094491" className="flex w-full items-center justify-center rounded-full border border-line bg-white/5 px-5 py-3 font-semibold text-white sm:w-auto">
                Contact on WhatsApp
              </a>
            </div>
          </div>
        </SectionShell>

        <SectionShell eyebrow="Quick View" title="What clients can do on the website.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {liveMetrics.map((metric) => (
              <div key={metric.label} className="glass rounded-[1.5rem] px-6 py-5">
                <p className="text-sm uppercase tracking-[0.16em] text-muted">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </SectionShell>
      </main>
      <Footer />
    </div>
  );
}
