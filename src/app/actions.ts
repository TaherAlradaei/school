"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function contactFormSubmit(values: z.infer<typeof contactFormSchema>) {
  // Here you would typically handle the form submission,
  // e.g., send an email, save to a database, etc.
  // For this example, we'll just simulate a successful submission.
  console.log("Contact form submitted:", values);
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { success: true };
}
