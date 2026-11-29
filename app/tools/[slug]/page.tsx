import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Construction, Sparkles } from "lucide-react";
import AppShell from "@/components/app-shell";
import { PageHeader } from "@/components/ui";
import { getProfile } from "@/lib/data";
import { isSupabaseConfigured } from "@/lib/config";

export const dynamic = "force-dynamic";

const TOOLS: Record<string, { title: string; description: string; status: string; details: string[] }> = {
  image: {
    title: "Image Generation",
    description: "Create and edit images from text prompts and reference images.",
    status: "Provider integration planned",
    details: ["Text-to-image generation", "Image editing and variations", "Generation history and downloads"],
  },
  video: {
    title: "Video Generation",
    description: "Turn prompts and images into short AI-generated videos.",
    status: "Provider integration planned",
    details: ["Text-to-video and image-to-video", "Background generation jobs", "Video preview and downloads"],
  },
  automation: {
    title: "AI Automation",
    description: "Connect AI agents, triggers and approved actions into repeatable workflows.",
    status: "Workflow engine planned",
    details: ["Visual workflow builder", "Triggers, actions and schedules", "Run history and approval steps"],
  },
  "voice-cloning": {
    title: "Voice Cloning",
    description: "Create speech using a voice you own or have explicit permission to reproduce.",
    status: "Consent-aware provider integration planned",
    details: ["Voice ownership and consent checks", "Text-to-speech generation", "Audio preview and downloads"],
  },
  "3d": {
    title: "3D Model Generator",
    description: "Generate 3D assets from text or images and inspect supported export formats.",
    status: "3D provider integration planned",
    details: ["Text-to-3D and image-to-3D", "Interactive model preview", "GLB, GLTF or OBJ export when supported"],
  },
  coding: {
    title: "AI Coding",
    description: "Generate, explain, debug and improve code with an AI coding assistant.",
    status: "Coding workspace planned",
    details: ["Code generation and explanation", "Bug diagnosis and fixes", "Project workspace and export"],
  },
};

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  if (!isSupabaseConfigured()) redirect("/setup");
  const profile = await getProfile();
  if (!profile) redirect("/login");

  const { slug } = await params;
  const tool = TOOLS[slug];
  const initial = (profile.display_name ?? "U").trim().charAt(0).toUpperCase() || "U";
  const user = { name: profile.display_name ?? "Your workspace", email: "Personal workspace", initial };

  if (!tool) {
    return (
      <AppShell user={user}>
        <PageHeader title="Tool not found" subtitle="That tool is not part of CloneAI Studio." />
        <Link className="back-link" href="/"><ArrowLeft size={14} /> Back to overview</Link>
      </AppShell>
    );
  }

  return (
    <AppShell user={user}>
      <PageHeader eyebrow="AI WORKSPACE" title={tool.title} subtitle={tool.description} />
      <section className="form-card">
        <div className="roadmap-head">
          <span className="roadmap-icon"><Construction size={18} /></span>
          <div>
            <h3>Module foundation created</h3>
            <p className="form-lead" style={{ margin: "6px 0 0" }}>
              This page is a navigation and planning foundation. Generation is not enabled yet, so it will not pretend to run an AI model.
            </p>
          </div>
        </div>
        <p className="tool-tag" style={{ marginTop: 18 }}>{tool.status}</p>
        <h4 className="roadmap-subhead">Planned capabilities</h4>
        <ul className="roadmap-list">
          {tool.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
          <Link className="primary-button" href="/settings"><Sparkles size={15} /> Check model settings</Link>
          <Link className="subtle-button" href="/agents">Open existing AI agents</Link>
        </div>
      </section>
    </AppShell>
  );
}
