
'use client';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { roadmaps } from "@/lib/roadmaps-data";
import { Map, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function RoadmapsPage() {

  const RoadmapList = ({ roadmaps }: { roadmaps: typeof roadmaps }) => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {roadmaps.map((roadmap) => (
        <Link href="#" key={roadmap.title} className="block group">
        <Card className="flex flex-col h-full transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
          <CardHeader>
            <div className="flex items-start gap-4">
                <Map className="h-8 w-8 text-primary mt-1" />
                <div>
                    <CardTitle className="font-headline text-lg">{roadmap.title}</CardTitle>
                    <CardDescription className="text-sm mt-1">{roadmap.description}</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="flex-grow">
            <h4 className="font-semibold text-sm mb-2">Key Topics:</h4>
            <div className="flex flex-wrap gap-2">
              {roadmap.topics.map((topic) => (
                <Badge key={topic} variant="secondary">{topic}</Badge>
              ))}
            </div>
          </CardContent>
           <div className="p-6 pt-2 flex justify-end">
              <p className="flex items-center text-xs font-semibold text-primary/80 group-hover:text-primary">
                View Roadmap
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
        title="Developer Roadmaps"
        description="Curated learning paths based on community-approved roadmaps from roadmap.sh."
      />
      <div className="mt-8">
        <RoadmapList roadmaps={roadmaps} />
      </div>
    </AppLayout>
  );
}
