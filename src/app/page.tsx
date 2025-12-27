import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Users, Trophy, Sparkles } from "lucide-react";
import { Icons } from "@/components/icons";

export default function Home() {
  const features = [
    {
      icon: <Trophy className="w-8 h-8 text-accent" />,
      title: "Discover Hackathons",
      description: "Find the best hackathons, filter by your interests, and get ready to build.",
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Find Your Dream Team",
      description: "Connect with skilled students from your campus and beyond to collaborate on projects.",
    },
    {
      icon: <Sparkles className="w-8 h-8 text-accent" />,
      title: "AI-Powered Tools",
      description: "Get a competitive edge with our AI resume roaster and hackathon idea analyzer.",
    },
    {
      icon: <Code className="w-8 h-8 text-accent" />,
      title: "Build & Ship Projects",
      description: "Collaborate in dedicated project rooms, manage tasks, and build your portfolio.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold font-headline">Campus Collab</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="/login"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Login
          </Link>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-20 md:py-32 lg:py-40 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    The Ultimate Hub for
                    <span className="block text-primary">Student Innovators</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Find teammates, discover hackathons, and build amazing projects. Campus Collab is your launchpad for a career in tech.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/signup">Get Started</Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/hackathons">Explore Hackathons</Link>
                  </Button>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                 <div className="w-full max-w-md p-8 bg-card/50 rounded-2xl border-2 border-dashed border-border">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-4">
                            <Trophy className="w-10 h-10 text-accent" />
                            <div className="flex-1">
                                <p className="font-bold">HackAI 2024</p>
                                <p className="text-sm text-muted-foreground">Team Up Now!</p>
                            </div>
                        </div>
                        <div className="flex -space-x-2 overflow-hidden justify-center">
                            <img className="inline-block h-12 w-12 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/p1/100/100" alt="User" />
                            <img className="inline-block h-12 w-12 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/p2/100/100" alt="User" />
                            <img className="inline-block h-12 w-12 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/p3/100/100" alt="User" />
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold">+2</div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-card">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">
                  Everything You Need to Succeed
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  From finding the right people to getting AI-powered feedback, we've got you covered.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-4 mt-12">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-background/50 hover:bg-background transition-colors duration-300">
                  <CardHeader className="flex flex-col items-center text-center">
                    {feature.icon}
                    <CardTitle className="font-headline mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-muted-foreground">
                    <p>{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Campus Collab. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
