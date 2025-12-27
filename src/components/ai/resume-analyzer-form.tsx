"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { improveResumeWithAI, ImproveResumeWithAIOutput } from "@/ai/flows/improve-resume-with-ai";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Loader2, CheckCircle, Flame, ShieldCheck, Target, Lightbulb, DraftingCompass } from "lucide-react";

const formSchema = z.object({
  resumeText: z.string().min(100, {
    message: "Please paste your full resume text of at least 100 characters.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export function ResumeAnalyzerForm() {
  const [analysis, setAnalysis] = useState<ImproveResumeWithAIOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      resumeText: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await improveResumeWithAI(data);
      setAnalysis(result);
    } catch (error) {
      console.error("Error analyzing resume:", error);
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing your resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const analysisSections = analysis ? [
    { icon: Flame, title: "Weak Points", content: analysis.weakPoints },
    { icon: CheckCircle, title: "Proof-Based Improvements", content: analysis.proofBasedImprovements },
    { icon: ShieldCheck, title: "ATS Safe Improvements", content: analysis.atsSafeImprovements },
    { icon: Target, title: "Better Bullet Points", content: analysis.betterBulletPoints },
    { icon: DraftingCompass, title: "Suggested Projects", content: analysis.suggestedProjects },
  ] : [];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">AI Resume Roaster</CardTitle>
          <CardDescription>
            Paste your resume text below. Our AI will analyze it and provide actionable feedback to help you land your dream job.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="resumeText"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Resume Text</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the full text content of your resume here..."
                        className="min-h-[300px] resize-y"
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
                    Roasting...
                  </>
                ) : (
                  "Roast My Resume"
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
                <p className="mt-4 text-muted-foreground">AI is heating up the oven...</p>
            </Card>
        )}
        {analysis && (
          <>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 font-headline text-lg">
                        <Lightbulb className="h-5 w-5 text-accent"/>
                        Overall Feedback
                    </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {analysis.overallFeedback}
                </CardContent>
            </Card>

            <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
                {analysisSections.map((section, index) => {
                    const Icon = section.icon;
                    return (
                        <AccordionItem key={section.title} value={`item-${index}`} className="border-border bg-card rounded-lg mb-2 px-4">
                            <AccordionTrigger className="font-headline text-base hover:no-underline">
                                <div className="flex items-center gap-3">
                                    <Icon className="h-5 w-5 text-accent"/>
                                    {section.title}
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground whitespace-pre-wrap pt-2 pb-4">
                                {section.content}
                            </AccordionContent>
                        </AccordionItem>
                    )
                })}
            </Accordion>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Cringe-Free Version</CardTitle>
                    <CardDescription>Here's your resume with the filler and cringe removed.</CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground bg-background p-4 rounded-md max-h-96 overflow-y-auto whitespace-pre-wrap">
                   {analysis.cringeFillerRemoved}
                </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
