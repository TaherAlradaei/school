
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { firestore } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export function ContactForm() {
  const { t } = useLanguage();
  const { toast } = useToast();

  const formSchema = z.object({
    name: z.string().min(2, { message: t('validationMinName') }),
    phone: z.string().min(5, { message: t('validationMinPhone') }),
    email: z.string().email({ message: t('validationEmail') }),
    projectType: z.string().min(1, { message: t('validationProjectType') }),
    message: z.string().min(10, { message: t('validationMinMessage') }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      projectType: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const submissionsCollection = collection(firestore, "submissions");
      await addDoc(submissionsCollection, {
        ...values,
        submittedAt: new Date(),
      });
      console.log("Contact form submitted and saved to Firestore:", values);
      toast({
        title: t('formSuccessTitle'),
        description: t('formSuccessDescription'),
      });
      form.reset();
    } catch (error) {
        console.error("Error saving to Firestore:", error);
        toast({
            title: "Error",
            description: "Failed to submit form.",
            variant: "destructive"
        })
    }
  }

  return (
    <>
        <h3 className="text-2xl font-bold font-arabic text-primary-custom mb-6">{t('formTitle')}</h3>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="block text-primary-custom font-semibold mb-2">{t('formName')}</FormLabel>
                    <FormControl>
                        <Input placeholder={t('formNamePlaceholder')} {...field} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel className="block text-primary-custom font-semibold mb-2">{t('formPhone')}</FormLabel>
                    <FormControl>
                        <Input placeholder={t('formPhonePlaceholder')} {...field} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel className="block text-primary-custom font-semibold mb-2">{t('formEmail')}</FormLabel>
                <FormControl>
                    <Input placeholder={t('formEmailPlaceholder')} {...field} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"/>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

            <FormField
              control={form.control}
              name="projectType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-primary-custom font-semibold mb-2">{t('formProjectType')}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                        <SelectValue placeholder={t('projectTypePlaceholder')} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="residential">{t('projectTypeResidential')}</SelectItem>
                      <SelectItem value="commercial">{t('projectTypeCommercial')}</SelectItem>
                      <SelectItem value="industrial">{t('projectTypeIndustrial')}</SelectItem>
                      <SelectItem value="renovation">{t('projectTypeRenovation')}</SelectItem>
                      <SelectItem value="consultation">{t('projectTypeConsultation')}</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
                <FormItem>
                <FormLabel className="block text-primary-custom font-semibold mb-2">{t('formMessage')}</FormLabel>
                <FormControl>
                    <Textarea rows={4} placeholder={t('formMessagePlaceholder')} {...field} className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"/>
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />

            <Button type="submit" className="btn-primary w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t('formSubmitting') : t('formSubmit')}
            </Button>
            
            <p className="text-sm text-secondary-custom mt-4 text-center">
                {t('formNotice')}
            </p>
        </form>
        </Form>
    </>
  );
}
