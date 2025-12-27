import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Bookmark, Users, ArrowRight } from "lucide-react";

type Hackathon = {
  id: string;
  name: string;
  organizer: string;
  date: string;
  location: string;
  prize: string;
  tags: string[];
  image: string;
};

type HackathonCardProps = {
  hackathon: Hackathon;
};

function getImage(id: string): ImagePlaceholder | undefined {
  return PlaceHolderImages.find(img => img.id === id);
}

export function HackathonCard({ hackathon }: HackathonCardProps) {
  const image = getImage(hackathon.image);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-40 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
          <div className="absolute bottom-2 right-2">
            <Badge className="bg-background/80 text-foreground backdrop-blur-sm">{hackathon.location}</Badge>
          </div>
        </div>
        <div className="p-4">
          <CardTitle className="font-headline text-xl mb-1">{hackathon.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{hackathon.organizer} &bull; {hackathon.date}</p>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="flex items-center justify-between mb-4">
            <p className="text-lg font-bold text-primary">${hackathon.prize}</p>
            <div className="flex gap-2">
                {hackathon.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="outline" size="sm">
          <Bookmark className="mr-2 h-4 w-4" />
          Save
        </Button>
        <Button size="sm" className="flex-1">
          Find Team
          <Users className="ml-2 h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
