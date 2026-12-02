import Link from "next/link";
import { redirect } from "next/navigation";
import { MessageSquareText, Sparkles } from "lucide-react";
import AppShell from "@/components/app-shell";
import ChatPanel from "@/components/chat-panel";
import { DemoBanner } from "@/components/ui";
import { getProfile, listAgents, listConversations, listMessages } from "@/lib/data";
import { effectiveModel, effectiveProvider, isSupabaseConfigured, PROVIDERS } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  if (!isSupabaseConfigured()) redirect("/setup");
  const profile = await getProfile();
  if (!profile) redirect("/login");

  const agents = await listAgents();
  const initial = (profile.display_name ?? "U").trim().charAt(0).toUpperCase() || "U";

  if (agents.length === 0) {
    return (
      <AppShell user={{ name: profile.display_name ?? "Your workspace", email: "Personal workspace", initial }}>
        <section className="chatgpt-welcome">
          <div className="chatgpt-mark"><Sparkles size={22} /></div>
          <h1>What can I help with?</h1>
          <p>Create your first AI assistant to start chatting. You can customise its instructions and connect your preferred model.</p>
          <Link className="primary-button" href="/agents/new">Create your first assistant</Link>
        </section>
      </AppShell>
    );
  }

  const agent = agents[0];
  const conversations = await listConversations(agent.id);
  const latest = conversations[0] ?? null;
  const messages = latest ? await listMessages(latest.id) : [];
  const provider = effectiveProvider(agent.provider);
  const model = effectiveModel(agent.provider, agent.model);

  return (
    <AppShell user={{ name: profile.display_name ?? "Your workspace", email: "Personal workspace", initial }}>
      <div className="chatgpt-page">
        <div className="chatgpt-heading">
          <div>
            <div className="chatgpt-kicker"><MessageSquareText size={14} /> PERSONAL AI WORKSPACE</div>
            <h1>What can I help with?</h1>
            <p>Chat with {agent.name} · {PROVIDERS[provider]?.label ?? provider} · {model}</p>
          </div>
          <Link className="chatgpt-new-chat" href="/agents">Manage assistants</Link>
        </div>
        <DemoBanner provider={provider} requested={agent.provider} />
        <ChatPanel
          agentId={agent.id}
          agentName={agent.name}
          initialMessages={messages}
          initialConversationId={latest?.id ?? null}
          demo={provider === "demo"}
        />
        <p className="chatgpt-disclaimer">CloneAI can make mistakes. Check important information.</p>
      </div>
    </AppShell>
  );
}
