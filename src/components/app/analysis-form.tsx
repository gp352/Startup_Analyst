"use client";

import type { UseFormReturn } from "react-hook-form";
import type { z } from "zod";
import {
  BrainCircuit, Briefcase, FileText, LoaderCircle, MapPin, Mic, Newspaper, SlidersHorizontal, Upload
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import type { formSchema } from "@/lib/schemas";

interface AnalysisFormProps {
  form: UseFormReturn<z.infer<typeof formSchema>>;
  onSubmit: (values: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
}

export function AnalysisForm({ form, onSubmit, isLoading }: AnalysisFormProps) {
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        field.onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <BrainCircuit className="h-6 w-6" /> AI Analyst Workspace
            </CardTitle>
            <CardDescription>
              Input startup data and configure analysis parameters. The AI will synthesize information to generate actionable insights.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold font-headline">Data Ingestion</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="pitchDeck"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><FileText className="h-4 w-4" />Pitch Deck (PDF)</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-4">
                          <Input
                            id="pitchDeck"
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            onChange={(e) => handleFileChange(e, field)}
                          />
                          <Label htmlFor="pitchDeck" className="flex-1 cursor-pointer">
                            <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary transition-colors">
                              <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                              <p className="mt-2 text-sm text-muted-foreground">
                                {field.value ? "PDF selected" : "Click to upload a PDF"}
                              </p>
                            </div>
                          </Label>
                        </div>
                      </FormControl>
                      <FormDescription>
                        {field.value ? `File ready to be analyzed.` : "Upload the startup's pitch deck."}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="callTranscript"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Mic className="h-4 w-4" />Call Transcript</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Paste founder call transcripts..." className="min-h-[120px] resize-y" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="founderUpdates"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Newspaper className="h-4 w-4" />Founder Updates & Emails</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Paste relevant founder updates, emails, or other communications..." className="min-h-[120px] resize-y" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="publicData"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Newspaper className="h-4 w-4" />Public Data</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Paste public data, news articles, or other relevant web content..." className="min-h-[120px] resize-y" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h3 className="text-lg font-semibold font-headline">Company Profile</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="sector"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><Briefcase className="h-4 w-4" />Sector</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., SaaS, FinTech, HealthTech" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><MapPin className="h-4 w-4" />Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., San Francisco, CA" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold font-headline flex items-center gap-2"><SlidersHorizontal className="h-5 w-5" />Customizable Weightages</h3>
                <p className="text-sm text-muted-foreground">
                  Adjust the importance of different criteria for the final recommendation.
                </p>
              </div>
              <FormField
                control={form.control}
                name="weights"
                render={() => (
                  <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                    <FormField
                      control={form.control}
                      name="weights.team"
                      render={({ field: { value, onChange } }) => (
                        <FormItem>
                          <div className="flex justify-between items-center">
                            <Label>Team Experience</Label>
                            <span className="text-sm font-medium w-8 text-center">{value}</span>
                          </div>
                          <FormControl>
                            <Slider defaultValue={[value]} min={0} max={10} step={1} onValueChange={(vals) => onChange(vals[0])} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="weights.market"
                      render={({ field: { value, onChange } }) => (
                        <FormItem>
                          <div className="flex justify-between items-center">
                            <Label>Market Size</Label>
                            <span className="text-sm font-medium w-8 text-center">{value}</span>
                          </div>
                          <FormControl>
                            <Slider defaultValue={[value]} min={0} max={10} step={1} onValueChange={(vals) => onChange(vals[0])} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="weights.product"
                      render={({ field: { value, onChange } }) => (
                        <FormItem>
                          <div className="flex justify-between items-center">
                            <Label>Product Innovation</Label>
                            <span className="text-sm font-medium w-8 text-center">{value}</span>
                          </div>
                          <FormControl>
                            <Slider defaultValue={[value]} min={0} max={10} step={1} onValueChange={(vals) => onChange(vals[0])} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="weights.traction"
                      render={({ field: { value, onChange } }) => (
                        <FormItem>
                          <div className="flex justify-between items-center">
                            <Label>Traction</Label>
                            <span className="text-sm font-medium w-8 text-center">{value}</span>
                          </div>
                          <FormControl>
                            <Slider defaultValue={[value]} min={0} max={10} step={1} onValueChange={(vals) => onChange(vals[0])} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                )}
              />
            </div>

            <Button type="submit" size="lg" disabled={isLoading} className="w-full md:w-auto">
              {isLoading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <BrainCircuit />
              )}
              <span className="ml-2">{isLoading ? "Analyzing..." : "Analyze Startup"}</span>
            </Button>
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
