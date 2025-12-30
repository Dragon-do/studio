"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import { ImproveResumeWithAIInput, ResumeAnalysisOutput } from "@/ai/flows/improve-resume-with-ai";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Loader2, CheckCircle, Flame, ShieldCheck, Target, Lightbulb, DraftingCompass, FileUp, X, FileCheck2, Bot, Trophy, Info, AlertTriangle, Zap, Puzzle, Users, Star, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const formSchema = z.object({
  resumeText: z.string().optional(),
  file: z.instanceof(File).optional(),
}).refine(data => !!data.resumeText || !!data.file, {
  message: "Please either paste your resume text or upload a file.",
  path: ["resumeText"], 
});


type FormValues = z.infer<typeof formSchema>;

export function ResumeAnalyzerForm() {
  const [analysis, setAnalysis] = useState<ResumeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("file-upload");
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { resumeText: "" },
  });

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      form.setValue("file", file, { shouldValidate: true });
      form.clearErrors("file");
    } else {
      form.setError("file", { type: "manual", message: "Invalid file. Please upload a PDF or DOCX file."});
      toast({
        title: "Invalid File Type",
        description: "Please upload a .pdf, .doc, or .docx file.",
        variant: "destructive",
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
  });

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }

  const handleSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    
    const isTextMode = activeTab === 'text-input';
    const resumeText = data.resumeText || '';
    const file = data.file;

    if (isTextMode && resumeText.trim().length < 100) {
        form.setError("resumeText", { message: "Please paste your full resume text of at least 100 characters." });
        setIsLoading(false);
        return;
    }

    if (!isTextMode && !file) {
        form.setError("file", { message: "Please upload a resume file." });
        setIsLoading(false);
        return;
    }

    try {
        let requestBody: ImproveResumeWithAIInput = {
            resumeText: isTextMode ? resumeText : undefined,
        };

        if (!isTextMode && file) {
            const fileDataUri = await fileToBase64(file);
            requestBody.fileDataUri = fileDataUri;
        }

        const response = await fetch('/api/genkit/improveResumeWithAIFlow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setAnalysis(result);

    } catch (error: any) {
      console.error("Error analyzing resume:", error);
      toast({
        title: "Analysis Failed",
        description: error.message || "There was an error analyzing your resume. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const analysisSections = analysis ? [
    { icon: Flame, title: "Weak Sections", content: analysis.weakSections },
    { icon: Target, title: "Cringe / Filler Lines", content: analysis.cringeFillerLines },
    { icon: CheckCircle, title: "Missing Impact Points", content: analysis.missingImpactPoints },
    { icon: ShieldCheck, title: "ATS Compatibility", content: analysis.atsCompatibility },
    { icon: DraftingCompass, title: "Suggested Next Steps", content: analysis.suggestedNextSteps },
  ] : [];

  const sectionFeedbackItems = analysis?.sectionFeedback ? [
    { icon: Info, title: "Summary", content: analysis.sectionFeedback.summary },
    { icon: Sparkles, title: "Skills", content: analysis.sectionFeedback.skills },
    { icon: Puzzle, title: "Projects", content: analysis.sectionFeedback.projects },
    { icon: Briefcase, title: "Experience", content: analysis.sectionFeedback.experience },
    { icon: GraduationCap, title: "Education", content: analysis.sectionFeedback.education },
  ] : [];

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex flex-col gap-6">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
                        <TabsTrigger value="file-upload">Upload Resume File</TabsTrigger>
                        <TabsTrigger value="text-input">Paste Resume Text</TabsTrigger>
                    </TabsList>
                    <TabsContent value="file-upload" className="mt-6">
                        <Card>
                            <CardHeader>
                            <CardTitle className="font-headline">Analyze by File</CardTitle>
                            <CardDescription>
                                Upload your .pdf or .docx file for the most accurate roast.
                            </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="file"
                                render={({ fieldState }) => (
                                    <FormItem>
                                        <FormLabel>Your Resume File</FormLabel>
                                        <FormControl>
                                            <div
                                            {...getRootProps({disabled: activeTab !== 'file-upload'})}
                                            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-colors ${activeTab !== 'file-upload' ? 'bg-muted/50 cursor-not-allowed' : 'cursor-pointer'} ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'} ${fieldState.error ? 'border-destructive' : ''}`}
                                            >
                                            <input {...getInputProps()} />
                                            {form.getValues("file") ? (
                                                <div className="text-center">
                                                    <FileCheck2 className="mx-auto h-12 w-12 text-green-500"/>
                                                    <p className="mt-2 font-semibold text-foreground">{form.getValues("file")?.name}</p>
                                                    <p className="text-xs text-muted-foreground">Click or drag another file to replace</p>
                                                    <Button variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); form.setValue("file", undefined); }}>
                                                        <X className="mr-2 h-4 w-4"/> Remove
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="text-center">
                                                    <FileUp className="mx-auto h-12 w-12 text-muted-foreground"/>
                                                    <p className="mt-2 text-sm text-muted-foreground">
                                                        {isDragActive ? "Drop the resume here..." : "Drag & drop file, or click to select"}
                                                    </p>
                                                    <p className="mt-1 text-xs text-muted-foreground">PDF, DOC, DOCX up to 5MB</p>
                                                </div>
                                            )}
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="text-input" className="mt-6">
                        <Card>
                            <CardHeader>
                            <CardTitle className="font-headline">Analyze by Text</CardTitle>
                            <CardDescription>
                                Paste your resume text for a quick analysis.
                            </CardDescription>
                            </CardHeader>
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
                                        disabled={activeTab !== 'text-input'}
                                    />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
                <CardFooter>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? ( <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Roasting... </> ) : ( "Roast My Resume" )}
                    </Button>
                </CardFooter>
            </form>
        </Form>
      </div>
      
      <div className="space-y-4">
        {isLoading && !analysis && (
            <Card className="flex flex-col items-center justify-center p-8 h-full">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">AI is heating up the oven...</p>
                <p className="text-sm text-muted-foreground">This can take a moment.</p>
            </Card>
        )}
        {analysis && (
          <div className="space-y-4">
            <Card className="bg-secondary/50">
                <CardHeader className="text-center">
                    <CardTitle className="font-headline text-2xl">Overall Score</CardTitle>
                    <div className="relative mx-auto my-4 h-32 w-32">
                        <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-border" strokeWidth="2"></circle>
                            <g className="origin-center -rotate-90 transform">
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-primary transition-all duration-500" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - analysis.overallScore}></circle>
                            </g>
                        </svg>
                        <div className="absolute top-1/2 start-1/2 transform -translate-y-1/2 -translate-x-1/2">
                            <span className="text-center text-4xl font-bold text-foreground">{analysis.overallScore}</span>
                        </div>
                    </div>
                     <CardDescription className="italic">&quot;{analysis.firstImpression}&quot;</CardDescription>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader><CardTitle className="flex items-center gap-2 font-headline text-lg"><Lightbulb className="h-5 w-5 text-accent"/>Strengths</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">{analysis.strengths}</CardContent>
            </Card>

            <Accordion type="multiple" className="w-full space-y-2">
                {analysisSections.map((section, index) => {
                    const Icon = section.icon;
                    return (
                        <AccordionItem key={section.title} value={`item-${index}`} className="border-border bg-card rounded-lg px-4">
                            <AccordionTrigger className="font-headline text-base hover:no-underline">
                                <div className="flex items-center gap-3">
                                    <Icon className="h-5 w-5 text-accent"/>
                                    {section.title}
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground whitespace-pre-wrap pt-2 pb-4">{section.content}</AccordionContent>
                        </AccordionItem>
                    )
                })}
            </Accordion>
            
            <Card>
                <CardHeader><CardTitle className="font-headline text-lg">Section-wise Feedback</CardTitle></CardHeader>
                <CardContent>
                     <Accordion type="multiple" className="w-full space-y-2">
                        {sectionFeedbackItems.map((section, index) => (
                           <AccordionItem key={section.title} value={`section-${index}`} className="border-border bg-secondary/30 rounded-lg px-4">
                            <AccordionTrigger className="font-semibold text-sm hover:no-underline">
                                <div className="flex items-center gap-3">
                                    <section.icon className="h-5 w-5"/>
                                    {section.title}
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-muted-foreground whitespace-pre-wrap pt-2 pb-4">{section.content}</AccordionContent>
                        </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
            </Card>

             <Card>
                <CardHeader><CardTitle className="font-headline text-lg">Rewrite Examples</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground bg-background p-4 rounded-md max-h-96 overflow-y-auto whitespace-pre-wrap">{analysis.rewriteExamples}</CardContent>
            </Card>

             <Card>
                <CardHeader><CardTitle className="flex items-center gap-2 font-headline text-lg"><Flame className="h-5 w-5 text-destructive"/>Final Verdict</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap">{analysis.finalVerdict}</CardContent>
            </Card>
          </div>
        )}
         {!isLoading && !analysis && (
                 <Card className="flex flex-col items-center justify-center p-8 text-center h-full">
                    <Bot className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-bold font-headline">Resume Roast Report</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                       Your detailed resume analysis will appear here.
                    </p>
                </Card>
            )}
      </div>
    </div>
  );
}
