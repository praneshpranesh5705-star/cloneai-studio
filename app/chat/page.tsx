import { redirect } from "next/navigation";
import Link from "next/link";
import { Bot, Plus, MessageSquare } from "lucide-react";
import AppShell from "@/components/app-shell";
import ChatPanel from "@/components/chat-panel";
import { DemoBanner, PageHeader } from "@/components/ui";
import {
  getProfile,
  listAgents,
  listConversations,
  listMessages,
} from "@/lib/data";
import {
  effectiveModel,
  effectiveProvider,
  isSupabaseConfigured,
  PROVIDERS,
} from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ agent?: string }>;
}) {
  if (!isSupabaseConfigured()) redirect("/setup");
  const profile = await getProfile();
  if (!profile) redirect("/login");

  const agents = await listAgents();
  const { agent: requestedAgentId } = await searchParams;
  const selectedAgent =
    agents.find((agent) => agent.id === requestedAgentId) ?? agents[0] ?? null;

  const initial = (profile.display_name ?? "U").trim().charAt(0).toUpperCase() || "U";
  const user = {
    name: profile.display_name ?? "Your workspace",
    email: "Personal workspace",
    initial,
  };

  if (!selectedAgent) {
    return (
      <AppShell user={user}>
        <PageHeader
          eyebrow="AI CHATBOT"
          title="Your AI chatbot"
          subtitle="Chat with any of your saved AI agents from one workspace."
        />
        <section className="activity-card">
          <div className="chatbot-empty">
            <div className="empty-icon"><Bot size={22} /></div>
            <h3>Create your first AI agent</h3>
            <p>Your chatbot uses an agent's instructions, selected model and knowledge base. Create an agent to start chatting.</p>
            <Link className="primary-button" href="/agents/new"><Plus size={16} /> Create agent</Link>
          </div>
        </section>
      </AppShell>
    );
  }

  const conversations = await listConversations(selectedAgent.id);
  const latest = conversations[0] ?? null;
  const messages = latest ? await listMessages(latest.id) : [];
  const provider = effectiveProvider(selectedAgent.provider);
  const model = effectiveModel(selectedAgent.provider, selectedAgent.model);
  const demo = provider === "demo";

  return (
    <AppShell user={user}>
      <PageHeader
        eyebrow="AI CHATBOT"
        title="Your AI chatbot"
        subtitle="Choose an agent and start a conversation. Chats are saved to that agent's history."
        action={<Link className="primary-button" href="/agents/new"><Plus size={16} /> New agent</Link>}
      />

      <div className="chatbot-agent-picker">
        <div className="chatbot-agent-picker-label"><MessageSquare size={15} /> Choose an agent</div>
        <div className="chatbot-agent-options">
          {agents.map((agent) => (
            <Link
              key={agent.id}
              href={`/chat?agent=${encodeURIComponent(agent.id)}`}
              className={agent.id === selectedAgent.id ? "chatbot-agent-option selected" : "chatbot-agent-option"}
              aria-current={agent.id === selectedAgent.id ? "page" : undefined}
            >
              <Bot size={14} />
              <span>{agent.name}</span>
              <small>{PROVIDERS[agent.provider]?.label ?? agent.provider}</small>
            </Link>
          ))}
        </div>
      </div>

      <div className="chatbot-active-agent">
        <div>
          <div className="eyebrow"><span className="live-dot" /> {PROVIDERS[provider]?.label ?? provider} · {model}</div>
          <h2>{selectedAgent.name}</h2>
          <p>{selectedAgent.description || "Your selected AI agent is ready for a conversation."}</p>
        </div>
        <Link href={`/agents/${selectedAgent.id}`} className="subtle-button">Agent settings & knowledge</Link>
      </div>

      <DemoBanner provider={provider} requested={selectedAgent.provider} />
      <ChatPanel
        key={selectedAgent.id}
        agentId={selectedAgent.id}
        agentName={selectedAgent.name}
        initialMessages={messages}
        initialConversationId={latest?.id ?? null}
        demo={demo}
      />
    </AppShell>
  );
}
