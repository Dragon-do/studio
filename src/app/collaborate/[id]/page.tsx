'use client';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { collaborationPosts, comments as placeholderComments, users } from "@/lib/placeholder-data";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MapPin, Calendar, CircleUserRound, Check, X, Hourglass } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { formatDistanceToNow } from 'date-fns';
import { Textarea } from "@/components/ui/textarea";

export default function CollaborationPostPage({ params }: { params: { id: string } }) {
  const post = collaborationPosts.find(p => p.id === params.id);
  const comments = placeholderComments.filter(c => c.postId === params.id);

  if (!post) {
    notFound();
  }
  
  const membersJoined = post.members.length;
  const spotsLeft = post.teamSize - membersJoined;
  const isFull = spotsLeft <= 0;
  const postDate = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });

  return (
    <AppLayout>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
            {/* Post Details Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Badge variant={post.category === 'PROJECT' ? 'secondary' : 'default'}>{post.category}</Badge>
                        <span className="text-sm text-muted-foreground">{postDate}</span>
                    </div>
                    <CardTitle className="font-headline text-3xl mt-2">{post.title}</CardTitle>
                    <div className="flex items-center gap-2 pt-2">
                         <Avatar className="h-8 w-8">
                            <AvatarImage src={PlaceHolderImages.find(p => p.id === 'profile1')?.imageUrl} />
                            <AvatarFallback>{post.createdBy.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-sm">{post.createdBy}</p>
                            <p className="text-xs text-muted-foreground">{post.college}</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{post.description}</p>
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-2 text-sm">
                            <Users className="h-5 w-5 text-primary" /> 
                            <span>Seeking <strong>{post.teamSize} members</strong> ({spotsLeft} spots open)</span>
                        </div>
                         <div className="flex items-center gap-2 text-sm">
                            <MapPin className="h-5 w-5 text-primary" /> 
                            <span>{post.mode}</span>
                        </div>
                    </div>
                     <div className="mt-6">
                        <h4 className="font-semibold mb-2">Skills Required</h4>
                        <div className="flex flex-wrap gap-2">
                            {post.skillsRequired.map(skill => (
                                <Badge key={skill} variant="secondary">{skill}</Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Comment Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Discussion</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <Textarea placeholder="Add a comment..."/>
                        <Button className="mt-2">Post Comment</Button>
                    </div>
                    <div className="space-y-4">
                        {comments.map(comment => (
                            <div key={comment.id} className="flex gap-4">
                                <Avatar>
                                    <AvatarImage src={PlaceHolderImages.find(p => p.id === comment.user.avatar)?.imageUrl} />
                                    <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold text-sm">{comment.user.name}</p>
                                        <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
                                    </div>
                                    <p className="text-muted-foreground text-sm">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Right Sidebar */}
        <div className="md:col-span-1 space-y-6">
            <Card className="bg-secondary/50">
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Team Members ({membersJoined}/{post.teamSize})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {post.members.map(member => (
                        <div key={member.name} className="flex items-center gap-3">
                             <Avatar className="h-10 w-10">
                                <AvatarImage src={PlaceHolderImages.find(p => p.id === member.avatar)?.imageUrl} />
                                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{member.name}</p>
                                <p className="text-xs text-muted-foreground">Team Member</p>
                            </div>
                        </div>
                    ))}
                    {!isFull && <p className="text-sm text-muted-foreground">... and {spotsLeft} spots open!</p>}
                    <Button className="w-full" disabled={isFull}>
                        Request to Join
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Join Requests</CardTitle>
                </CardHeader>
                 <CardContent className="space-y-4">
                     <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={PlaceHolderImages.find(p => p.id === 'profile4')?.imageUrl} />
                                <AvatarFallback>D</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">Dana White</p>
                                <p className="text-xs text-muted-foreground">"I have experience with Spring Boot!"</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 text-green-500 border-green-500 hover:bg-green-500/10 hover:text-green-500"><Check className="h-4 w-4"/></Button>
                            <Button variant="outline" size="icon" className="h-8 w-8 text-red-500 border-red-500 hover:bg-red-500/10 hover:text-red-500"><X className="h-4 w-4"/></Button>
                        </div>
                    </div>
                     <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={PlaceHolderImages.find(p => p.id === 'profile1')?.imageUrl} />
                                <AvatarFallback>A</AvatarFallback>
                            </Avatar>
                             <p className="font-semibold">Alex Doe</p>
                        </div>
                        <div className="flex items-center gap-2 text-yellow-500">
                             <Hourglass className="h-4 w-4"/>
                            <span>Pending</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
