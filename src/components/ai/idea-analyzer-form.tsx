"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { analyzeHackathonIdea, AnalyzeHackathonIdeaOutput } from "@/ai/flows/analyze-hackathon-idea";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Zap, Lightbulb, Puzzle, Users, Star, BarChart } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const formSchema = z.object({
  ideaText: z.string().min(50, {
    message: "Please provide a detailed description of at least 50 characters.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function IdeaAnalyzerForm() {
  const [analysis, setAnalysis] = useState<AnalyzeHackathonIdeaOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ideaText: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeHackathonIdea(data);
      setAnalysis(result);
    } catch (error) {
      console.error("Error analyzing idea:", error);
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing your idea. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const analysisSections = analysis ? [
      { icon: Zap, title: "Feasibility", content: analysis.feasibility },
      { icon: Lightbulb, title: "Improvements", content: analysis.improvements },
      { icon: Puzzle, title: "Recommended Tech Stack", content: analysis.techStack },
      { icon: Star, title: "Additional Features", content: analysis.features },
      { icon: Users, title: "Judge Perception", content: analysis.judgePerception },
  ] : [];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Hackathon Idea Analyzer</CardTitle>
          <CardDescription>
            Paste your problem statement or describe your PPT. Our AI will give you structured feedback.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="ideaText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Idea</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A platform that connects student developers with non-profits for volunteer projects..."
                        className="min-h-[200px] resize-y"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Idea"
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="space-y-4">
        {isLoading && (
            <Card className="flex flex-col items-center justify-center p-8">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">AI is thinking...</p>
            </Card>
        )}
        {analysis && (
            <Card className="bg-secondary/50">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">Readiness Score</CardTitle>
                    <div className="relative mx-auto my-4 h-24 w-24">
                        <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-border" strokeWidth="2"></circle>
                            <g className="origin-center -rotate-90 transform">
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-primary" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - analysis.readinessScore}></circle>
                            </g>
                        </svg>
                        <div className="absolute top-1/2 start-1/2 transform -translate-y-1/2 -translate-x-1/2">
                            <span className="text-center text-2xl font-bold text-foreground">{analysis.readinessScore}</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4 p-4">
                  {analysisSections.map(section => {
                    const Icon = section.icon;
                    return (
                        <Card key={section.title}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 font-headline text-lg">
                                    <Icon className="h-5 w-5 text-accent"/>
                                    {section.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                                {section.content}
                            </CardContent>
                        </Card>
                    )
                  })}
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
