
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
import { useLanguage } from "@/hooks/use-language";

const formSchema = z.object({
  userRequirements: z.string().min(20, { message: "Please describe your project in at least 20 characters." }),
});

export function SmartSuggestions() {
  const { t } = useLanguage();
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
        <h2 className="text-section-title font-arabic text-primary-custom">
            {t('aiSuggestionsTitle')}
        </h2>
        <p className="mt-4 text-body-large text-secondary-custom leading-relaxed">
          {t('aiSuggestionsSubtitle')}
        </p>
        <div className="card-enhanced mt-8">
            <h3 className="text-2xl font-bold font-arabic text-primary-custom mb-6">{t('aiSuggestionsFormTitle')}</h3>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="userRequirements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="block text-primary-custom font-semibold mb-2">{t('aiSuggestionsFormLabel')}</FormLabel>
                      <FormControl>
                        <Textarea rows={5} placeholder={t('aiSuggestionsFormPlaceholder')} {...field} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"/>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="btn-primary w-full" disabled={isLoading}>
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('aiSuggestionsLoading')}...</> : t('aiSuggestionsButton')}
                </Button>
              </form>
            </Form>
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold font-arabic text-primary-custom mb-4">{t('aiSuggestionsResultsTitle')}</h3>
        <div className="p-6 bg-white rounded-lg min-h-[300px] flex items-center justify-center shadow-soft">
          {isLoading ? (
            <div className="text-center text-secondary-custom">
              <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-primary-custom" />
              <p>{t('aiSuggestionsAnalyzing')}</p>
            </div>
          ) : error ? (
            <p className="text-destructive">{error}</p>
          ) : suggestions.length > 0 ? (
            <ul className="space-y-4">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-primary-custom mt-1 shrink-0" />
                  <span className="text-secondary-custom">{suggestion}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-secondary-custom text-center">{t('aiSuggestionsPlaceholder')}</p>
          )}
        </div>
      </div>
    </div>
  );
}

    