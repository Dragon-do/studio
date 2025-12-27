import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";

export default function ResourcesPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Roadmaps & Resources"
        description="Curated learning paths and resources to level up your skills."
      />
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm mt-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground" />
          <h3 className="text-2xl font-bold tracking-tight font-headline">
            Coming Soon
          </h3>
          <p className="text-sm text-muted-foreground">
            We are curating the best roadmaps, project ideas, and resources for you.
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
