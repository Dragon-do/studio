"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import { ResumeAnalysisOutput } from "@/ai/flows/improve-resume-with-ai";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Loader2, CheckCircle, Flame, ShieldCheck, Target, Lightbulb, DraftingCompass, FileUp, X, FileCheck2, FileText, Bot, Trophy, Info, AlertTriangle, Zap, Puzzle, Users, Star, GraduationCap, Briefcase, Sparkles } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const textFormSchema = z.object({
  resumeText: z.string().min(100, {
    message: "Please paste your full resume text of at least 100 characters.",
  }),
});

const fileFormSchema = z.object({
  file: z.instanceof(File).refine(file => file !== null, "Please upload a file."),
});


type TextFormValues = z.infer<typeof textFormSchema>;
type FileFormValues = z.infer<typeof fileFormSchema>;

export function ResumeAnalyzerForm() {
  const [analysis, setAnalysis] = useState<ResumeAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const { toast } = useToast();

  const textForm = useForm<TextFormValues>({
    resolver: zodResolver(textFormSchema),
    defaultValues: { resumeText: "" },
  });

  const fileForm = useForm<FileFormValues>({
    resolver: zodResolver(fileFormSchema),
    defaultValues: { file: undefined },
  });

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      fileForm.setValue("file", file);
      fileForm.clearErrors("file");
    } else {
      fileForm.setError("file", { type: "manual", message: "Invalid file. Please upload a PDF or DOCX file."});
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

  const handleTextSubmit: SubmitHandler<TextFormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const response = await fetch('/api/genkit/improveResumeWithAI', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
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

  const handleFileSubmit: SubmitHandler<FileFormValues> = async (data) => {
    if (!data.file) {
      toast({ title: "No file selected", description: "Please upload a resume file.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    setAnalysis(null);
    setUploadProgress(0);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => (prev ?? 0) < 95 ? (prev ?? 0) + 10 : 95);
      }, 200);

      const arrayBuffer = await data.file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const requestBody = {
          fileBuffer: buffer,
          mimeType: data.file.type,
      }

      await new Promise(resolve => setTimeout(resolve, 2500));
      clearInterval(progressInterval);
      setUploadProgress(100);

      toast({ title: "Roast In Progress", description: "The AI is now reviewing your resume." });
      
      const response = await fetch('/api/genkit/analyzeResumeFile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setAnalysis(result);

    } catch (error) {
      console.error("Error analyzing resume file:", error);
      toast({
        title: "Analysis Failed",
        description: "There was an error processing your resume file. It might be corrupted or in an unexpected format.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(null);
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
        <Tabs defaultValue="file-upload" className="w-full">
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
                    <Form {...fileForm}>
                    <form onSubmit={fileForm.handleSubmit(handleFileSubmit)}>
                        <CardContent className="space-y-4">
                        <FormField
                            control={fileForm.control}
                            name="file"
                            render={({ fieldState }) => (
                                <FormItem>
                                    <FormLabel>Your Resume File</FormLabel>
                                    <FormControl>
                                        <div
                                        {...getRootProps()}
                                        className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'} ${fieldState.error ? 'border-destructive' : ''}`}
                                        >
                                        <input {...getInputProps()} />
                                        {fileForm.getValues("file") ? (
                                            <div className="text-center">
                                                <FileCheck2 className="mx-auto h-12 w-12 text-green-500"/>
                                                <p className="mt-2 font-semibold text-foreground">{fileForm.getValues("file")?.name}</p>
                                                <p className="text-xs text-muted-foreground">Click or drag another file to replace</p>
                                                <Button variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); fileForm.setValue("file", undefined, { shouldValidate: true }); }}>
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
                        {uploadProgress !== null && (
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Processing...</p>
                                <Progress value={uploadProgress} className="w-full" />
                            </div>
                        )}
                        </CardContent>
                        <CardFooter>
                        <Button type="submit" disabled={isLoading || !fileForm.getValues("file")}>
                            {isLoading ? ( <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Roasting... </> ) : ( "Roast My Resume" )}
                        </Button>
                        </CardFooter>
                    </form>
                    </Form>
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
                    <Form {...textForm}>
                    <form onSubmit={textForm.handleSubmit(handleTextSubmit)}>
                        <CardContent>
                        <FormField
                            control={textForm.control}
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
                            {isLoading ? ( <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Roasting... </> ) : ( "Roast My Resume" )}
                        </Button>
                        </CardFooter>
                    </form>
                    </Form>
                </Card>
            </TabsContent>
        </Tabs>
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
