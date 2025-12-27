import { AppLayout } from "@/components/app-layout";
import { IdeaAnalyzerForm } from "@/components/ai/idea-analyzer-form";
import { PageHeader } from "@/components/page-header";

export default function IdeaAnalyzerPage() {
  return (
    <AppLayout>
      <PageHeader
        title="AI Idea Analyzer"
        description="Validate your hackathon idea and get a head start."
      />
      <div className="mt-8">
        <IdeaAnalyzerForm />
      </div>
    </AppLayout>
  );
}
