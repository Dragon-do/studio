import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Code, Users, Trophy, Sparkles, Star, Bot, BookOpen } from "lucide-react";
import { Icons } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Home() {
  const features = [
    {
      icon: <Trophy className="w-8 h-8 text-primary" />,
      title: "Discover Hackathons",
      description: "Find the best hackathons and never miss an opportunity.",
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Build Your Dream Team",
      description: "Connect with skilled students who match your vibe.",
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "AI Powered Support",
      description: "AI resume review + hackathon PPT analyzer to help you win.",
    },
    {
      icon: <BookOpen className="w-8 h-8 text-primary" />,
      title: "Collaborate & Win",
      description: "Project rooms, chat, task management & performance ratings.",
    },
  ];

  const testimonials = [
      {
          quote: "Campus Collab was a game-changer. I found a team for HackAI and we ended up winning first place. The AI analyzer gave us the edge we needed.",
          name: "Sarah L.",
          college: "Tech University",
          role: "Frontend Developer",
          avatar: "https://picsum.photos/seed/t1/100/100",
      },
      {
          quote: "I went from being a solo coder to leading a team of four. The credibility system helped me showcase my skills and get noticed.",
          name: "Mike P.",
          college: "State College",
          role: "Project Lead",
          avatar: "https://picsum.photos/seed/t2/100/100",
      },
      {
          quote: "The resume roaster is brutal, but in the best way possible. It completely transformed my resume and I started getting way more interviews.",
          name: "Jessica Y.",
          college: "Design Institute",
          role: "UI/UX Designer",
          avatar: "https://picsum.photos/seed/t3/100/100",
      }
  ]

  return (
    <div className="flex flex-col min-h-dvh bg-background">
       <header className="sticky top-0 z-50 px-4 lg:px-6 h-16 flex items-center border-b border-border/20 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Icons.logo className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold font-headline text-foreground">Campus Collab</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            Login
          </Link>
          <Button asChild variant="default" className="shadow-lg shadow-primary/30 hover:shadow-primary/50">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full pt-24 pb-32 md:pt-32 md:pb-40 lg:pt-40 lg:pb-48">
           <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-b from-background via-background to-black/50"></div>
           <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-primary/10 via-transparent to-transparent -z-10 opacity-50"></div>
          
          <div className="container px-4 md:px-6">
            <div className="grid gap-12 lg:grid-cols-2">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl xl:text-6xl/none">
                    We Don’t Just Build Teams. <br/>
                    <span className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">We Build Tech Leaders.</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    From finding your dream hackathon squad to building powerful projects, Campus Collab turns ambition into real outcomes.
                  </p>
                </div>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                   <Button size="lg" asChild className="shadow-lg shadow-primary/40 hover:shadow-primary/60">
                     <Link href="/signup">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button size="lg" variant="outline">
                    Watch Demo
                  </Button>
                </div>
              </div>
              <div className="hidden lg:flex items-center justify-center relative">
                 <Image src="https://picsum.photos/seed/hero-3d/600/600" width={600} height={600} alt="3D abstract element" className="rounded-full orange-glow opacity-80" data-ai-hint="abstract 3d" />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-card/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-3">
                 <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">
                  The Experience
                </div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-foreground">
                  Your Entire Tech Journey, Amplified
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Go from a student with an idea to a leader with a portfolio of wins. We provide the tools, you bring the ambition.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4 mt-16">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-background/60 border-border hover:border-primary/80 glow-effect flex flex-col">
                  <CardHeader className="items-center text-center">
                    <div className="p-4 bg-secondary rounded-lg">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline mt-4 text-foreground">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center text-muted-foreground text-sm flex-1">
                    <p>{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
         <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
             <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-3">
                 <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">
                  Success Stories
                </div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-foreground">
                  Hear From The Students We Empowered
                </h2>
              </div>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
                {testimonials.map(t => (
                    <Card key={t.name} className="bg-card/50 border-border/50 flex flex-col justify-between">
                        <CardContent className="pt-6">
                            <p className="text-muted-foreground italic">&quot;{t.quote}&quot;</p>
                        </CardContent>
                        <CardHeader className="flex-row items-center gap-4 pt-4">
                            <Avatar className="w-12 h-12">
                                <AvatarImage src={t.avatar} />
                                <AvatarFallback>{t.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-bold text-foreground">{t.name}</p>
                                <p className="text-sm text-muted-foreground">{t.college} - {t.role}</p>
                            </div>
                        </CardHeader>
                    </Card>
                ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 relative overflow-hidden">
             <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-t from-background via-black/80 to-transparent"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-gradient-to-r from-transparent via-primary/10 to-transparent blur-3xl -z-10"></div>
            <div className="container px-4 md:px-6 text-center">
                <h2 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl xl:text-6xl/none">
                    Ready To Build Your Tech Empire?
                </h2>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground md:text-xl">
                    Join thousands of student innovators. Find your team, build your project, and start winning.
                </p>
                 <div className="flex justify-center gap-4 mt-8">
                   <Button size="lg" asChild className="shadow-lg shadow-primary/40 hover:shadow-primary/60">
                     <Link href="/signup">Start Your Journey <ArrowRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button size="lg" variant="secondary" asChild>
                    <Link href="/hackathons">Explore Hackathons</Link>
                  </Button>
                </div>
            </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t border-border/20">
        <div className="flex items-center gap-2">
            <Icons.logo className="h-5 w-5 text-primary" />
            <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Campus Collab. All rights reserved.
            </p>
        </div>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs text-muted-foreground hover:text-primary underline-offset-4">
            Terms of Service
          </Link>
          <Link href="#" className="text-xs text-muted-foreground hover:text-primary underline-offset-4">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
