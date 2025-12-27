import { AppLayout } from "@/components/app-layout";
import { ResumeAnalyzerForm } from "@/components/ai/resume-analyzer-form";
import { PageHeader } from "@/components/page-header";

export default function ResumeAnalyzerPage() {
  return (
    <AppLayout>
      <PageHeader
        title="AI Resume Roaster"
        description="Get honest, AI-powered feedback to make your resume shine."
      />
      <div className="mt-8">
        <ResumeAnalyzerForm />
      </div>
    </AppLayout>
  );
}
