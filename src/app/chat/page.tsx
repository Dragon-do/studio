
'use client';
import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Search } from "lucide-react";
import { collaborationPosts as allCollaborationPosts } from "@/lib/placeholder-data";
import { CollaborationPostCard } from "@/components/collaboration-post-card";
import { Input } from "@/components/ui/input";

export default function CollaboratePage() {
  const [activeTab, setActiveTab] = useState("projects");
  const collaborationPosts = allCollaborationPosts || [];

  const projectPosts = collaborationPosts.filter(p => p.category === 'PROJECT');
  const hackathonPosts = collaborationPosts.filter(p => p.category === 'HACKATHON');

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <PageHeader
          title="Collaboration Hub"
          description="Find teammates for your next big project or hackathon."
        />
        <div className="flex w-full md:w-auto items-center gap-2">
            <div className="relative w-full md:w-auto flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search posts..."
                className="w-full md:w-56 lg:w-64 pl-9"
              />
            </div>
            <Button asChild>
                <Link href="/collaborate/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Post
                </Link>
            </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
        <TabsList>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="hackathons">Hackathons</TabsTrigger>
        </TabsList>
        <TabsContent value="projects" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projectPosts.map(post => (
                    <CollaborationPostCard key={post.id} post={post} />
                ))}
            </div>
        </TabsContent>
        <TabsContent value="hackathons" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {hackathonPosts.map(post => (
                    <CollaborationPostCard key={post.id} post={post} />
                ))}
            </div>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}
