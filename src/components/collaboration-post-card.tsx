import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ArrowRight, CheckCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";


type Member = {
    name: string;
    avatar: string;
};

type Post = {
    id: string;
    category: "PROJECT" | "HACKATHON";
    title: string;
    description: string;
    createdBy: string;
    college: string;
    skillsRequired: string[];
    teamSize: number;
    members: Member[];
    mode: "Remote" | "Onsite";
    status: "Open" | "Closed";
    createdAt: string;
};

type CollaborationPostCardProps = {
  post: Post;
};

export function CollaborationPostCard({ post }: CollaborationPostCardProps) {
    const membersJoined = post.members.length;
    const spotsLeft = post.teamSize - membersJoined;
    const isFull = spotsLeft <= 0;

  return (
    <Card className="flex flex-col transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
        <CardHeader>
            <div className="flex items-start justify-between">
                <Badge variant={post.category === 'PROJECT' ? 'secondary' : 'default'}>
                    {post.category}
                </Badge>
                <Badge variant="outline" className={cn(
                    post.status === 'Open' ? 'border-green-500 text-green-500' : 'border-red-500 text-red-500'
                )}>
                    {post.status}
                </Badge>
            </div>
            <CardTitle className="font-headline text-lg mt-2">{post.title}</CardTitle>
            <CardDescription className="line-clamp-2 h-10">{post.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
            <div>
                <h4 className="text-xs font-semibold mb-2 text-muted-foreground">SKILLS NEEDED</h4>
                <div className="flex flex-wrap gap-1">
                    {post.skillsRequired.map(skill => (
                        <Badge key={skill} variant="outline">{skill}</Badge>
                    ))}
                </div>
            </div>
             <div>
                <h4 className="text-xs font-semibold mb-2 text-muted-foreground">TEAM</h4>
                <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground"/>
                    <span>{membersJoined} / {post.teamSize} members</span>
                </div>
            </div>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
             <div className="flex -space-x-2 overflow-hidden">
                {post.members.map(member => {
                    const avatar = PlaceHolderImages.find(p => p.id === member.avatar);
                    return (
                        <Avatar key={member.name} className="h-8 w-8 border-2 border-background">
                            <AvatarImage src={avatar?.imageUrl} />
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )
                })}
            </div>
             <Button asChild className="w-full">
                <Link href={`/collaborate/${post.id}`}>
                    {isFull ? 'View Team' : 'View Details'} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
             </Button>
        </CardFooter>
    </Card>
  );
}
