import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function ChatPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Collaborate"
        description="Chat with your team and manage your projects."
      />
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-8">
        <div className="flex flex-col items-center gap-2 text-center">
            <MessageSquare className="h-16 w-16 text-muted-foreground" />
          <h3 className="text-2xl font-bold tracking-tight font-headline">
            Coming Soon
          </h3>
          <p className="text-sm text-muted-foreground">
            Real-time chat and project collaboration rooms are being built.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
