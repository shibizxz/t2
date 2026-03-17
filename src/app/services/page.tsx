import { AlertTriangle, BriefcaseBusiness, ShieldHalf } from "lucide-react";
import { Footer } from "@/components/footer";
import { SectionShell } from "@/components/section-shell";
import { SiteHeader } from "@/components/site-header";

const services = [
  {
    title: "Challenge Passing",
    description:
      "We help clients pass Phase 1 and Phase 2 prop firm challenges through a simple onboarding and direct-contact process.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Funded Account Management",
    description:
      "We manage funded accounts safely with focus on protecting the account and generating profit.",
    icon: ShieldHalf,
  },
];

const rules = [
  "Challenge Passing for Phase 1 and Phase 2",
  "Funded Account Management with account protection focus",
  "Simple application flow",
  "Direct contact on WhatsApp and email",
];

export default function ServicesPage() {
  return (
    <div className="shell">
      <SiteHeader />
      <main>
        <SectionShell
          eyebrow="Services"
          title="Two core services presented clearly for direct client action."
          description="This page keeps the offer focused so clients immediately understand what services are available."
        >
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            {services.map(({ title, description, icon: Icon }) => (
              <div key={title} className="glass rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
                <div className="inline-flex rounded-2xl bg-accent/10 p-3 text-accent">
                  <Icon size={24} />
                </div>
                <h2 className="mt-5 text-2xl font-semibold sm:mt-6 sm:text-3xl">{title}</h2>
                <p className="mt-3 text-base leading-7 text-muted sm:mt-4 sm:leading-8">{description}</p>
              </div>
            ))}
          </div>
        </SectionShell>

        <SectionShell eyebrow="Service Focus" title="Keep the website focused on safety, clarity, and service presentation.">
          <div className="glass rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
            <div className="mb-8 flex items-center gap-3">
              <AlertTriangle className="text-signal" />
              <h3 className="text-2xl font-semibold">How the services should be positioned</h3>
            </div>
            <div className="grid gap-3 sm:gap-4 lg:grid-cols-2">
              {rules.map((rule) => (
                <div key={rule} className="rounded-[1.25rem] border border-line bg-white/[0.03] p-4 text-base text-muted sm:rounded-[1.5rem] sm:p-5">
                  {rule}
                </div>
              ))}
            </div>
          </div>
        </SectionShell>
      </main>
      <Footer />
    </div>
  );
}
