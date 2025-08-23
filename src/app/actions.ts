"use server";

import { z } from "zod";
import { smartProjectSuggestions } from "@/ai/flows/smart-project-suggestions";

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

const smartSuggestionsSchema = z.object({
    userRequirements: z.string(),
});

const projectGallery = [
    "A luxury villa construction with multiple stories and smart home integration.",
    "A high-rise commercial office building constructed using sustainable and eco-friendly materials.",
    "A complete interior renovation for a modern, open-concept downtown apartment.",
    "A public park landscaping project that includes a community garden and a modern playground.",
    "An industrial warehouse construction project featuring heavy-duty, polished concrete flooring.",
    "A historic building facade restoration, preserving architectural details while ensuring structural integrity.",
    "A design-build project for a mid-sized retail shopping center with ample parking.",
    "A pre-construction consulting project for a large-scale residential development.",
];

export async function getSmartSuggestions(values: z.infer<typeof smartSuggestionsSchema>) {
    try {
        const result = await smartProjectSuggestions({
            userRequirements: values.userRequirements,
            projectGallery: projectGallery,
        });
        return { success: true, data: result.suggestedProjects };
    } catch (error) {
        console.error("Error getting smart suggestions:", error);
        return { success: false, error: "Failed to get suggestions from AI. Please try again." };
    }
}
