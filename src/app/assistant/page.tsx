import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { ChatPanel } from "@/components/tools/ChatPanel";

export const metadata: Metadata = { title: "Prof IA" };

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title="Prof IA 🤖" subtitle="Pose tes questions sur tous tes cours : il t'explique simplement, étape par étape." />
      <div className="card">
        <ChatPanel />
      </div>
    </div>
  );
}
