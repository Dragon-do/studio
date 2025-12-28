import { AppLayout } from "@/components/app-layout";
import { ResumeAnalyzerForm } from "@/components/ai/resume-analyzer-form";
import { PageHeader } from "@/components/page-header";

export default function ResumeAnalyzerPage() {
  return (
    <AppLayout>
      <PageHeader
        title="AI Resume Roaster"
        description="Upload your resume for an honest, AI-powered roast to make it shine."
      />
      <div className="mt-8">
        <ResumeAnalyzerForm />
      </div>
    </AppLayout>
  );
}
