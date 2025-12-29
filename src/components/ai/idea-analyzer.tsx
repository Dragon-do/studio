"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import {
  PptAnalysisOutput,
} from "@/ai/flows/analyze-hackathon-idea";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Loader2,
  Zap,
  Lightbulb,
  Puzzle,
  Users,
  Star,
  FileUp,
  X,
  FileCheck2,
  AlertTriangle,
  Trophy,
  Info,
  CheckCircle,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

// This component uses a simulated backend process for PPT analysis.
// In a real-world application, the following would need to be implemented:
// 1. A Firebase Storage bucket to upload the .pptx file to.
// 2. A Firebase Cloud Function (or a server-side Next.js route) that:
//    - Is triggered by the frontend.
//    - Downloads the file from Firebase Storage using the Admin SDK.
//    - Saves it to a temporary directory.
//    - Uses 'pptx-parser' to extract the text content.
//    - Calls the Genkit 'analysisPrompt' with the extracted text.
//    - Returns the analysis result to the frontend.
// The current implementation calls the `analyzePpt` flow with a mock file path,
// which will trigger the error-handling state in the flow, as it cannot
// access a real file from the browser.


const textFormSchema = z.object({
  ideaText: z
    .string()
    .min(50, {
      message: "Please provide a description of at least 50 characters.",
    })
    .max(5000, { message: "Description must be 5000 characters or less." }),
  hackathonTheme: z.string().optional(),
});

// Define Zod schema for the PPT form. It expects a File object.
const pptFormSchema = z.object({
  file: z.instanceof(File).refine(file => file !== null, "Please upload a file."),
  hackathonTheme: z.string().optional(),
});


type TextFormValues = z.infer<typeof textFormSchema>;
type PptFormValues = z.infer<typeof pptFormSchema>;

export function IdeaAnalyzer() {
  const [analysis, setAnalysis] = useState<PptAnalysisOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const { toast } = useToast();

  const textForm = useForm<TextFormValues>({
    resolver: zodResolver(textFormSchema),
    defaultValues: { ideaText: "", hackathonTheme: "" },
  });
  
  // Setup react-hook-form for the PPT upload form.
  const pptForm = useForm<PptFormValues>({
    resolver: zodResolver(pptFormSchema),
    defaultValues: { file: undefined, hackathonTheme: "" },
  });

  // Setup react-dropzone for handling file drops and selection.
  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file && (file.type === "application/vnd.openxmlformats-officedocument.presentationml.presentation" || file.name.endsWith('.pptx'))) {
      pptForm.setValue("file", file);
       pptForm.clearErrors("file");
    } else {
      pptForm.setError("file", { type: "manual", message: "Invalid file type. Please upload a .pptx file."});
      toast({
        title: "Invalid File Type",
        description: "Please upload a .pptx file.",
        variant: "destructive",
      });
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
    },
    multiple: false,
  });

  const handleTextSubmit: SubmitHandler<TextFormValues> = async (data) => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const response = await fetch('/api/genkit/analyzeHackathonIdea', {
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
  
  // Handle submission for the PPT form.
  const handlePptSubmit: SubmitHandler<PptFormValues> = async (data) => {
    if (!data.file) {
      toast({ title: "No file selected", description: "Please upload a PPTX file.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    setAnalysis(null);
    setUploadProgress(0);

    // This is a mock of the upload and backend call process.
    // In a real app, this would involve Firebase Storage and a Cloud Function/Genkit flow call.
    try {
        // Mock upload progress
        const progressInterval = setInterval(() => {
            setUploadProgress(prev => (prev ?? 0) < 95 ? (prev ?? 0) + 5 : 95);
        }, 200);

        // In a real app, you would upload to Firebase Storage here.
        // const storageRef = ref(storage, `presentations/${Date.now()}_${data.file.name}`);
        // const uploadTask = uploadBytesResumable(storageRef, data.file);
        // ... and listen to progress events.

        // Simulate network latency and processing time.
        await new Promise(resolve => setTimeout(resolve, 4000));
        clearInterval(progressInterval);
        setUploadProgress(100);

        toast({
            title: "Analysis In Progress",
            description: "The AI is now evaluating your presentation. This may take a moment."
        });

        // This is a conceptual backend call. The `analyzePpt` flow is called with a
        // mock file path. The flow is designed to run in a Node.js environment
        // and expects a real file path. Since we can't provide one from the
        // browser, this call will use the mock path and trigger the flow's
        // error handling, demonstrating how a real backend failure would be reported.
        const requestBody = {
            filePath: "mock/path/to/" + data.file.name, // The backend would get a real path from Storage.
            hackathonTheme: data.hackathonTheme 
        };

        const response = await fetch('/api/genkit/analyzePpt', {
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
      console.error("Error analyzing PPT:", error);
      toast({
        title: "Analysis Failed",
        description: "There was an error analyzing your presentation. This is a simulated failure for demonstration.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(null);
    }
  };


  const analysisSections = analysis
    ? [
        { icon: Info, title: "Win Probability", content: analysis.winProbabilityExplanation },
        { icon: Trophy, title: "Strengths", content: analysis.strengths },
        { icon: AlertTriangle, title: "Weaknesses", content: analysis.weaknesses },
        { icon: Zap, title: "Major Red Flags", content: analysis.redFlags },
        { icon: Puzzle, title: "Missing Sections", content: analysis.missingSections },
        { icon: Users, title: "Judge Feedback", content: analysis.judgeFeedback },
        { icon: Lightbulb, title: "PPT Improvements", content: analysis.pptImprovements },
        { icon: Star, title: "Idea Improvements", content: analysis.ideaImprovements },
        { icon: CheckCircle, title: "Final Verdict", content: analysis.finalVerdict },
      ]
    : [];

  return (
    <Tabs defaultValue="text-input" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px] mx-auto">
        <TabsTrigger value="text-input">Analyze Idea Text</TabsTrigger>
        <TabsTrigger value="ppt-upload">Upload PPT</TabsTrigger>
      </TabsList>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-6">
            <TabsContent value="text-input">
                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline">Analyze by Text</CardTitle>
                    <CardDescription>
                        Paste your full presentation text or a detailed idea description.
                    </CardDescription>
                    </CardHeader>
                    <Form {...textForm}>
                    <form onSubmit={textForm.handleSubmit(handleTextSubmit)}>
                        <CardContent className="space-y-4">
                        <FormField
                            control={textForm.control}
                            name="ideaText"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Hackathon Idea / Presentation Text</FormLabel>
                                <FormControl>
                                <Textarea
                                    placeholder="For best results, paste all text from your presentation slides here. The more detail, the better the analysis."
                                    className="min-h-[200px] resize-y"
                                    {...field}
                                />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                         <FormField
                            control={textForm.control}
                            name="hackathonTheme"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Hackathon Theme / Rules (Optional)</FormLabel>
                                <FormControl>
                                <Input
                                    placeholder="e.g., 'Future of Work', 'Must use Google Cloud AI'"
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
            </TabsContent>
            <TabsContent value="ppt-upload">
                 <Card>
                    <CardHeader>
                    <CardTitle className="font-headline">Analyze by PPT</CardTitle>
                    <CardDescription>
                        Upload your .pptx file for a deep analysis. This feature is a simulation.
                    </CardDescription>
                    </CardHeader>
                    <Form {...pptForm}>
                    <form onSubmit={pptForm.handleSubmit(handlePptSubmit)}>
                        <CardContent className="space-y-4">
                        <FormField
                            control={pptForm.control}
                            name="file"
                            render={({ fieldState }) => (
                                <FormItem>
                                    <FormLabel>Presentation File</FormLabel>
                                    <FormControl>
                                         <div
                                            {...getRootProps()}
                                            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'} ${fieldState.error ? 'border-destructive' : ''}`}
                                            >
                                            <input {...getInputProps()} />
                                            {pptForm.getValues("file") ? (
                                                <div className="text-center">
                                                    <FileCheck2 className="mx-auto h-12 w-12 text-green-500"/>
                                                    <p className="mt-2 font-semibold text-foreground">{pptForm.getValues("file")?.name}</p>
                                                    <p className="text-xs text-muted-foreground">Click or drag another file to replace</p>
                                                    <Button variant="ghost" size="sm" className="mt-2 text-destructive hover:text-destructive" onClick={(e) => { e.stopPropagation(); pptForm.setValue("file", undefined, { shouldValidate: true }); }}>
                                                        <X className="mr-2 h-4 w-4"/> Remove
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="text-center">
                                                    <FileUp className="mx-auto h-12 w-12 text-muted-foreground"/>
                                                    <p className="mt-2 text-sm text-muted-foreground">
                                                        {isDragActive ? "Drop the file here..." : "Drag & drop a .pptx file, or click to select"}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={pptForm.control}
                            name="hackathonTheme"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Hackathon Theme / Rules (Optional)</FormLabel>
                                <FormControl>
                                <Input
                                    placeholder="e.g., 'Sustainability', 'Must use a specific API'"
                                    {...field}
                                />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        {uploadProgress !== null && (
                            <div className="space-y-1">
                                <p className="text-sm font-medium">Uploading...</p>
                                <Progress value={uploadProgress} className="w-full" />
                            </div>
                        )}
                        </CardContent>
                        <CardFooter>
                        <Button type="submit" disabled={isLoading || !pptForm.getValues("file")}>
                            {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing...
                            </>
                            ) : (
                            "Analyze My PPT"
                            )}
                        </Button>
                        </CardFooter>
                    </form>
                    </Form>
                </Card>
            </TabsContent>
        </div>
        
        <div className="space-y-4">
            {isLoading && !analysis && (
                <Card className="flex flex-col items-center justify-center p-8 h-full">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">AI is working its magic...</p>
                    <p className="text-sm text-muted-foreground">This can take up to a minute.</p>
                </Card>
            )}
            {analysis && (
                <Card className="bg-secondary/50">
                    <CardHeader className="text-center">
                        <CardTitle className="font-headline text-2xl">Overall Score</CardTitle>
                        <div className="relative mx-auto my-4 h-32 w-32">
                            <svg className="h-full w-full" width="36" height="36" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                                <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-border" strokeWidth="2"></circle>
                                <g className="origin-center -rotate-90 transform">
                                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-current text-primary transition-all duration-500" strokeWidth="2" strokeDasharray="100" strokeDashoffset={100 - analysis.score}></circle>
                                </g>
                            </svg>
                            <div className="absolute top-1/2 start-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                <span className="text-center text-4xl font-bold text-foreground">{analysis.score}</span>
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
                                <CardContent className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                    {section.content}
                                </CardContent>
                            </Card>
                        )
                    })}
                    </CardContent>
                </Card>
            )}
            {!isLoading && !analysis && (
                 <Card className="flex flex-col items-center justify-center p-8 text-center h-full">
                    <Zap className="h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-bold font-headline">Analysis Results</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Your hackathon idea analysis will appear here once you submit it.
                    </p>
                </Card>
            )}
        </div>
      </div>
    </Tabs>
  );
}
