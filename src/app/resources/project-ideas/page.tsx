'use client';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { projectIdeas } from "@/lib/projects-data";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProjectIdeasPage() {
  const beginnerProjects = projectIdeas.filter(p => p.difficulty === "Beginner");
  const intermediateProjects = projectIdeas.filter(p => p.difficulty === "Intermediate");
  const advancedProjects = projectIdeas.filter(p => p.difficulty === "Advanced");

  const ProjectList = ({ projects }: { projects: typeof projectIdeas }) => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Link href="#" key={project.title} className="block group">
        <Card className="flex flex-col h-full transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
          <CardHeader>
            <CardTitle className="font-headline text-lg">{project.title}</CardTitle>
            <CardDescription className="text-sm">{project.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
              ))}
            </div>
          </CardContent>
           <div className="p-6 pt-2 flex justify-end">
              <p className="flex items-center text-xs font-semibold text-primary/80 group-hover:text-primary">
                View Details
                <ArrowRight className="ml-2 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </p>
          </div>
        </Card>
        </Link>
      ))}
    </div>
  );

  return (
    <AppLayout>
      <PageHeader
        title="Project Ideas"
        description="Fuel your portfolio with these unique project ideas."
      />
      <div className="mt-8">
        <Tabs defaultValue="beginner" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
            <TabsTrigger value="beginner">Beginner</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
          <TabsContent value="beginner" className="mt-6">
            <ProjectList projects={beginnerProjects} />
          </TabsContent>
          <TabsContent value="intermediate" className="mt-6">
            <ProjectList projects={intermediateProjects} />
          </TabsContent>
          <TabsContent value="advanced" className="mt-6">
            <ProjectList projects={advancedProjects} />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
