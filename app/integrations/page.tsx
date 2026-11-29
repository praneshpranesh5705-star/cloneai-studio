import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Circle, ExternalLink, Link2, ShieldCheck, Sparkles } from "lucide-react";
import AppShell from "@/components/app-shell";
import { PageHeader } from "@/components/ui";
import { getProfile } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/config";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const integrations = [
  {
    id: "telegram",
    name: "Telegram",
    category: "Messaging",
    mark: "TG",
    color: "#48a9e8",
    description: "Connect an official Telegram bot to your AI agents for conversations, commands and notifications.",
    capabilities: ["AI bot conversations", "Webhook updates", "Automated alerts"],
    setup: "Create a bot with @BotFather, then configure its token and webhook on the server.",
    docs: "https://core.telegram.org/bots/api",
    docsLabel: "Telegram Bot API docs",
  },
  {
    id: "drive",
    name: "Google Drive",
    category: "Files & knowledge",
    mark: "GD",
    color: "#66b982",
    description: "Bring documents into CloneAI Studio and save generated files to an authorized Drive account.",
    capabilities: ["Browse authorized files", "Import documents", "Save generated files"],
    setup: "Create a Google Cloud OAuth client and request only the Drive scopes required by each feature.",
    docs: "https://developers.google.com/drive/api/guides/about-sdk",
    docsLabel: "Google Drive API docs",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Developer tools",
    mark: "GH",
    color: "#c4c9d7",
    description: "Let authorized AI workflows inspect repositories and help prepare code changes and pull requests.",
    capabilities: ["Repository access", "Issue and pull request workflows", "Branch-based code assistance"],
    setup: "Create a GitHub App or OAuth App with minimal repository permissions and a server-side callback.",
    docs: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps",
    docsLabel: "GitHub OAuth docs",
  },
  {
    id: "instagram",
    name: "Instagram",
    category: "Social media",
    mark: "IG",
    color: "#d78ac7",
    description: "Prepare and manage eligible professional-account publishing and messaging workflows through Meta APIs.",
    capabilities: ["Professional account connection", "Publishing where permitted", "Supported messaging and insights"],
    setup: "Create a Meta developer app, connect an eligible Instagram Professional account and complete required permissions/review.",
    docs: "https://developers.facebook.com/docs/instagram-platform/",
    docsLabel: "Instagram Platform docs",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Business messaging",
    mark: "WA",
    color: "#5ecb91",
    description: "Connect the official WhatsApp Business Platform for opt-in customer support and notification workflows.",
    capabilities: ["Inbound message webhooks", "Approved business messaging", "AI-assisted customer support"],
    setup: "Set up a Meta business portfolio, WhatsApp Business Account, business phone number and Cloud API permissions.",
    docs: "https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/",
    docsLabel: "WhatsApp Cloud API docs",
  },
];

export default async function IntegrationsPage() {
  if (!isSupabaseConfigured()) redirect("/setup");
  const profile = await getProfile();
  if (!profile) redirect("/login");

  const initial = (profile.display_name ?? "U").trim().charAt(0).toUpperCase() || "U";

  return (
    <AppShell user={{ name: profile.display_name ?? "Your workspace", email: "Personal workspace", initial }}>
      <PageHeader
        eyebrow="CONNECTED WORKSPACE"
        title={<>Integrations <span>Hub</span></>}
        subtitle="Bring your messaging, social, files and developer tools into one AI workspace."
      />

      <div className="integration-summary">
        <div className="integration-summary-icon"><Link2 size={18} /></div>
        <div>
          <strong>5 integrations ready for setup</strong>
          <p>No external accounts are connected yet. Authorize each service when its secure sign-in flow is enabled.</p>
        </div>
        <span className="integration-summary-state"><Circle size={8} /> 0 connected</span>
      </div>

      <div className="integration-grid">
        {integrations.map((item) => (
          <article className="integration-card" key={item.id}>
            <div className="integration-card-top">
              <div className="integration-brand" style={{ "--integration-color": item.color } as React.CSSProperties}>{item.mark}</div>
              <span className="integration-status"><Circle size={8} /> Not connected</span>
            </div>
            <div className="integration-category">{item.category}</div>
            <h2>{item.name}</h2>
            <p className="integration-description">{item.description}</p>
            <div className="integration-capabilities">
              {item.capabilities.map((capability) => (
                <span key={capability}><CheckCircle2 size={12} /> {capability}</span>
              ))}
            </div>
            <div className="integration-setup">
              <strong>What is needed</strong>
              <p>{item.setup}</p>
            </div>
            <div className="integration-actions">
              <span className="integration-coming-soon">Authorization not configured</span>
              <Link href={item.docs} target="_blank" rel="noreferrer" className="integration-doc-link">
                {item.docsLabel} <ExternalLink size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="integration-security">
        <ShieldCheck size={19} />
        <div>
          <strong>Security by design</strong>
          <p>OAuth tokens and bot credentials must be stored server-side, encrypted, scoped to the minimum permissions and never exposed in browser code. We will add account-specific connect/disconnect flows and webhook verification in the next implementation steps.</p>
        </div>
      </section>
    </AppShell>
  );
}
