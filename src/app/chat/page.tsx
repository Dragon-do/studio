
'use client';
import { useState } from "react";
import Link from "next/link";
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlusCircle, Search, ListFilter } from "lucide-react";
import { collaborationPosts as allCollaborationPosts } from "@/lib/placeholder-data";
import { CollaborationPostCard } from "@/components/collaboration-post-card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SortOption = "newest" | "oldest" | "open";

export default function CollaboratePage() {
  const [activeTab, setActiveTab] = useState("projects");
  const [sortOption, setSortOption] = useState<SortOption>("newest");
  const collaborationPosts = allCollaborationPosts || [];

  const getSortedAndFilteredPosts = (category: "PROJECT" | "HACKATHON") => {
    let posts = collaborationPosts.filter(p => p.category === category);

    if (sortOption === "open") {
      posts = posts.filter(p => p.status === 'Open');
    }

    return posts.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      if (sortOption === 'newest') {
        return dateB - dateA;
      }
      if (sortOption === 'oldest') {
        return dateA - dateB;
      }
      return 0; // for 'open' we just filter, default sort is newest
    });
  };

  const projectPosts = getSortedAndFilteredPosts('PROJECT');
  const hackathonPosts = getSortedAndFilteredPosts('HACKATHON');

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
        <div className="flex justify-between items-center">
            <TabsList>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="hackathons">Hackathons</TabsTrigger>
            </TabsList>

            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-9 gap-1">
                        <ListFilter className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">Sort</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuRadioGroup value={sortOption} onValueChange={(value) => setSortOption(value as SortOption)}>
                        <DropdownMenuRadioItem value="newest">Newest</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="oldest">Oldest</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="open">Open Only</DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>

        <TabsContent value="projects" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projectPosts.length > 0 ? (
                    projectPosts.map(post => <CollaborationPostCard key={post.id} post={post} />)
                ) : (
                    <p className="text-muted-foreground col-span-3">No project posts found.</p>
                )}
            </div>
        </TabsContent>
        <TabsContent value="hackathons" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {hackathonPosts.length > 0 ? (
                    hackathonPosts.map(post => <CollaborationPostCard key={post.id} post={post} />)
                ) : (
                     <p className="text-muted-foreground col-span-3">No hackathon posts found.</p>
                )}
            </div>
        </TabsContent>
      </Tabs>
    </AppLayout>
  );
}

