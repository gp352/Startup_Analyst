import { InsightMineDashboard } from "@/components/app/insight-mine-dashboard";
import { Header } from "@/components/app/header";
import { AgentBuilderChatContainer } from "@/components/app/agent-builder-chat-container";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full container mx-auto p-4 md:p-8 space-y-8">
        <InsightMineDashboard />
        <Separator />
        <AgentBuilderChatContainer />
      </main>
    </div>
  );
}
