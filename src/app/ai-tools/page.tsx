import Link from "next/link";
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Bot, FileText } from "lucide-react";

const tools = [
  {
    href: "/ai-tools/resume-analyzer",
    icon: FileText,
    title: "AI Resume Roaster",
    description: "Get ruthless feedback on your resume to make it recruiter-proof.",
  },
  {
    href: "/ai-tools/idea-analyzer",
    icon: Bot,
    title: "AI Idea Analyzer",
    description: "Validate your hackathon idea and get structured advice before you even start coding.",
  },
];

export default function AiToolsPage() {
  return (
    <AppLayout>
      <PageHeader
        title="AI Co-pilot"
        description="Your personal AI assistant to help you win."
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {tools.map((tool) => (
          <Link href={tool.href} key={tool.title}>
            <Card className="group flex h-full flex-col justify-between transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <tool.icon className="h-8 w-8 text-primary" />
                  <div>
                    <CardTitle className="font-headline text-xl">{tool.title}</CardTitle>
                    <CardDescription className="mt-1">{tool.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <div className="p-6 pt-0">
                  <p className="flex items-center text-sm font-semibold text-primary">
                    Use Tool
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </AppLayout>
  );
}
