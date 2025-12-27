import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Star, MessageSquare } from "lucide-react";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";

type User = {
  id: string;
  name: string;
  campus: string;
  year: string;
  rating: number;
  skills: string[];
  interests: string[];
  availability: string;
  avatar: string;
};

type UserCardProps = {
  user: User;
};

function getAvatar(id: string): ImagePlaceholder | undefined {
  return PlaceHolderImages.find(img => img.id === id);
}

export function UserCard({ user }: UserCardProps) {
  const avatarImage = getAvatar(user.avatar);

  return (
    <Card className="transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="items-center text-center p-4">
        <Avatar className="w-20 h-20 border-2 border-primary mb-2">
            {avatarImage && (
                <AvatarImage src={avatarImage.imageUrl} alt={user.name} data-ai-hint={avatarImage.imageHint} />
            )}
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h3 className="font-headline text-lg font-bold">{user.name}</h3>
        <p className="text-xs text-muted-foreground">{user.campus} &bull; {user.year}</p>
        <div className="flex items-center gap-1 text-primary mt-1">
            <Star className="w-4 h-4 fill-primary" />
            <span className="font-bold">{user.rating}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex flex-wrap justify-center gap-1">
            {user.skills.map(skill => (
                <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button className="w-full">
            <MessageSquare className="mr-2 h-4 w-4" />
            Connect
        </Button>
      </CardFooter>
    </Card>
  );
}
