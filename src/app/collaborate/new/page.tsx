'use client';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function NewPostPage() {
  return (
    <AppLayout>
      <PageHeader
        title="Create New Collaboration Post"
        description="Share your idea and find the perfect teammates."
      />

      <div className="mt-8 max-w-2xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Post Details</CardTitle>
                <CardDescription>Fill out the information below to find collaborators.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Category</Label>
                    <RadioGroup defaultValue="project" className="flex gap-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="project" id="project" />
                            <Label htmlFor="project">Project</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="hackathon" id="hackathon" />
                            <Label htmlFor="hackathon">Hackathon</Label>
                        </div>
                    </RadioGroup>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="title">Post Title</Label>
                    <Input id="title" placeholder="e.g., Building a decentralized social media app" />
                </div>
                
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea id="description" placeholder="Describe your project or what you're looking for in detail..." className="min-h-32"/>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="skills">Skills Required</Label>
                    <Input id="skills" placeholder="e.g., React, Node.js, Figma, UI/UX" />
                    <p className="text-xs text-muted-foreground">Enter skills separated by commas.</p>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <Label htmlFor="team-size">Team Size Needed</Label>
                        <Input id="team-size" type="number" min="1" max="10" placeholder="e.g., 3" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="mode">Collaboration Mode</Label>
                        <Select>
                            <SelectTrigger id="mode">
                                <SelectValue placeholder="Select mode" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="remote">Remote</SelectItem>
                                <SelectItem value="onsite">Onsite</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

            </CardContent>
            <CardFooter>
                <Button>Create Post</Button>
            </CardFooter>
        </Card>
      </div>
    </AppLayout>
  );
}
