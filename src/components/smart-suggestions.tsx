"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSmartSuggestions } from "@/app/actions";
import { Loader2, Lightbulb } from "lucide-react";

const formSchema = z.object({
  userRequirements: z.string().min(20, { message: "Please describe your project in at least 20 characters." }),
});

export function SmartSuggestions() {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userRequirements: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    setError(null);
    try {
      const result = await getSmartSuggestions(values);
      if (result.success && result.data) {
        setSuggestions(result.data);
      } else {
        setError(result.error || "An unknown error occurred.");
      }
    } catch (e) {
      setError("Failed to get suggestions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="font-headline text-4xl md:text-5xl text-primary">Need Inspiration?</h2>
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
          Describe your project, and our AI will suggest relevant examples from our portfolio to help you visualize the possibilities. This smart tool helps match your needs with our expertise.
        </p>
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Get AI-Powered Project Suggestions</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="userRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Project Requirements</FormLabel>
                      <FormControl>
                        <Textarea rows={5} placeholder="e.g., 'I need to build a modern, two-story family home with an open-concept kitchen and a focus on energy efficiency...'" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Getting Suggestions...</> : "Suggest Projects"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div>
        <h3 className="font-headline text-2xl text-primary mb-4">Suggested Projects</h3>
        <div className="p-6 bg-secondary rounded-lg min-h-[300px] flex items-center justify-center">
          {isLoading ? (
            <div className="text-center text-muted-foreground">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
              <p>Analyzing your requirements...</p>
            </div>
          ) : error ? (
            <p className="text-destructive">{error}</p>
          ) : suggestions.length > 0 ? (
            <ul className="space-y-4">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground text-center">Your suggested projects will appear here.</p>
          )}
        </div>
      </div>
    </div>
  );
}
