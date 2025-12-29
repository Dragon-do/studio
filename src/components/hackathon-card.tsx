import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Bookmark, Users, ArrowRight, Globe } from "lucide-react";
import { type Hackathon } from "@/ai/flows/scrape-hackathons";
import Link from "next/link";

type HackathonCardProps = {
  hackathon: Hackathon;
};

export function HackathonCard({ hackathon }: HackathonCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1 flex flex-col">
      <CardHeader className="p-0">
        <div className="relative h-40 w-full bg-secondary">
          {hackathon.imageUrl && (
            <Image
              src={hackathon.imageUrl}
              alt={hackathon.name}
              fill
              className="object-cover"
            />
          )}
          <div className="absolute top-2 right-2 flex gap-1">
             <Badge className="bg-background/80 text-foreground backdrop-blur-sm">{hackathon.mode}</Badge>
          </div>
           <div className="absolute bottom-2 left-2">
            <Badge variant="secondary" className="backdrop-blur-sm">{hackathon.platform}</Badge>
          </div>
        </div>
        <div className="p-4 pb-0">
          <CardTitle className="font-headline text-lg mb-1 leading-tight">{hackathon.name}</CardTitle>
          <p className="text-sm text-muted-foreground line-clamp-2 h-10">{hackathon.tagline}</p>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="flex items-center justify-between text-sm">
            <p className="font-bold text-primary">{hackathon.prize}</p>
            <p className="text-muted-foreground">{hackathon.startDate}</p>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild className="w-full">
          <Link href={hackathon.registrationLink} target="_blank">
            Register <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
