
'use client';
import Link from 'next/link';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Map, Lightbulb, ArrowRight } from "lucide-react";

const resources = [
  {
    href: "/resources/roadmaps",
    icon: Map,
    title: "Developer Roadmaps",
    description: "Curated learning paths to guide you from beginner to pro.",
  },
  {
    href: "/resources/project-ideas",
    icon: Lightbulb,
    title: "Project Ideas",
    description: "Get inspired with project ideas for all skill levels.",
  },
];

export default function ResourcesPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Roadmaps & Resources"
        description="Curated learning paths and resources to level up your skills."
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {resources.map((tool) => (
          <Link href={tool.href} key={tool.title} className="block group">
            <Card className="flex h-full flex-col justify-between transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20">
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
                    View Resources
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
