import { AppLayout } from "@/components/app-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";
import { users } from "@/lib/placeholder-data";
import { Edit, Github, Globe, Linkedin, Mail, Star } from "lucide-react";

export default function ProfilePage() {
  const user = users[0]; // Placeholder for logged-in user

  return (
    <AppLayout>
        <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1 flex flex-col gap-8">
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <Avatar className="w-24 h-24 border-4 border-primary mb-4">
                            <AvatarImage src="https://picsum.photos/seed/p1/200/200" alt={user.name} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <h2 className="text-2xl font-bold font-headline">{user.name}</h2>
                        <p className="text-muted-foreground">{user.campus} &bull; {user.year}</p>
                        <div className="flex items-center gap-1 text-primary mt-2">
                            <Star className="w-5 h-5 fill-primary" />
                            <span className="text-lg font-bold">{user.rating}</span>
                            <span className="text-sm text-muted-foreground ml-1">(21 reviews)</span>
                        </div>
                        <Button className="mt-4 w-full">
                            <Edit className="mr-2 h-4 w-4" /> Edit Profile
                        </Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Skills & Interests</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                        <div>
                            <h4 className="font-semibold mb-2">Tech Stack</h4>
                            <div className="flex flex-wrap gap-2">
                                {user.skills.map(skill => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Interests</h4>
                            <div className="flex flex-wrap gap-2">
                                {user.interests.map(interest => <Badge key={interest}>{interest}</Badge>)}
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-2">Availability</h4>
                            <div className="flex flex-wrap gap-2">
                                <Badge variant="outline">{user.availability}</Badge>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Links</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                        <LinkButton icon={Github} label="GitHub" href="#" />
                        <LinkButton icon={Linkedin} label="LinkedIn" href="#" />
                        <LinkButton icon={Globe} label="Portfolio" href="#" />
                        <LinkButton icon={Mail} label="Email" href="#" />
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2 flex flex-col gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Collaboration History</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">No projects completed yet.</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Reputation & Badges</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <BadgeCard name="Clutch Player" />
                        <BadgeCard name="Consistent Contributor" />
                        <BadgeCard name="Reliable Dev" />
                    </CardContent>
                </Card>
            </div>
        </div>
    </AppLayout>
  );
}

function LinkButton({ icon: Icon, label, href }: {icon: React.ElementType, label: string, href: string}) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
            <Icon className="h-4 w-4" />
            <span>{label}</span>
        </a>
    )
}

function BadgeCard({ name }: { name: string }) {
    return (
        <div className="flex flex-col items-center text-center p-4 border rounded-lg bg-secondary/50">
            <Star className="w-8 h-8 text-accent mb-2" />
            <p className="font-semibold text-sm">{name}</p>
        </div>
    )
}
