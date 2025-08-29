
"use server";

import { z } from "zod";
import { firestore }from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  phone: z.string(),
  projectType: z.string(),
  message: z.string(),
});

export async function contactFormSubmit(values: z.infer<typeof contactFormSchema>) {
  try {
    const submissionsCollection = collection(firestore, "submissions");
    await addDoc(submissionsCollection, {
      ...values,
      submittedAt: serverTimestamp(),
    });
    console.log("Contact form submitted and saved to Firestore:", values);
    return { success: true };
  } catch (error) {
    console.error("Error saving to Firestore:", error);
    return { success: false, error: "Failed to submit form." };
  }
}

