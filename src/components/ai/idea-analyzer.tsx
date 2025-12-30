"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import {
  AnalyzeHackathonIdeaInput,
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

const formSchema = z.object({
  ideaText: z.string().optional(),
  file: z.instanceof(File).optional(),
  hackathonTheme: z.string().optional(),
}).refine(data => !!data.ideaText || !!data.file, {
  message: "Please either enter an idea text or upload a file.",
  path: ["ideaText"], 
});

type FormValues = z.infer<typeof formSchema>;

export function IdeaAnalyzer() {
  const [analysis, setAnalysis] = useState<PptAnalysisOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("text-input");
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { ideaText: "", hackathonTheme: "" },
  });

  const onDrop = (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file && (file.type === "application/vnd.openxmlformats-officedocument.presentationml.presentation" || file.name.endsWith('.pptx'))) {
      form.setValue("file", file, { shouldValidate: true });
      form.clearErrors("file");
    } else {
      form.setError("file", { type: "manual", message: "Invalid file type. Please upload a .pptx file."});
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
    const ideaText = data.ideaText || '';
    const file = data.file;

    if (isTextMode && ideaText.trim().length < 50) {
        form.setError("ideaText", { message: "Please provide a description of at least 50 characters." });
        setIsLoading(false);
        return;
    }

    if (!isTextMode && !file) {
        form.setError("file", { message: "Please upload a file." });
        setIsLoading(false);
        return;
    }

    try {
      let requestBody: AnalyzeHackathonIdeaInput = {
        ideaText: isTextMode ? ideaText : undefined,
        hackathonTheme: data.hackathonTheme,
      };

      if (!isTextMode && file) {
        const fileDataUri = await fileToBase64(file);
        requestBody.fileDataUri = fileDataUri;
      }
      
      const response = await fetch('/api/genkit/analyzeHackathonIdeaFlow', {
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
      console.error("Error analyzing idea:", error);
      toast({
        title: "Analysis Failed",
        description: error.message || "There was an error analyzing your idea. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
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
    <Form {...form}>
       <form onSubmit={form.handleSubmit(handleSubmit)}>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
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
                        <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="ideaText"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Your Hackathon Idea / Presentation Text</FormLabel>
                                <FormControl>
                                <Textarea
                                    placeholder="For best results, paste all text from your presentation slides here. The more detail, the better the analysis."
                                    className="min-h-[200px] resize-y"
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
                <TabsContent value="ppt-upload">
                    <Card>
                        <CardHeader>
                        <CardTitle className="font-headline">Analyze by PPT</CardTitle>
                        <CardDescription>
                            Upload your .pptx file for a deep analysis.
                        </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="file"
                            render={({ fieldState }) => (
                                <FormItem>
                                    <FormLabel>Presentation File</FormLabel>
                                    <FormControl>
                                        <div
                                            {...getRootProps({disabled: activeTab !== 'ppt-upload'})}
                                            className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-colors ${activeTab !== 'ppt-upload' ? 'bg-muted/50 cursor-not-allowed' : 'cursor-pointer'} ${isDragActive ? 'border-primary bg-primary/10' : 'border-border'} ${fieldState.error ? 'border-destructive' : ''}`}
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
                        </CardContent>
                    </Card>
                </TabsContent>
                
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-base">Context</CardTitle>
                    </CardHeader>
                    <CardContent>
                          <FormField
                            control={form.control}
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
                 </Card>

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
      </form>
    </Form>
  );
}
