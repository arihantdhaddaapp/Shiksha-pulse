"use server";

import { z } from "zod";
import { detectMoodAndMotivate } from "@/ai/flows/motivational-mood-detection";

const sessionInputSchema = z.object({
  subject: z.string(),
  startTime: z.number(),
  endTime: z.number(),
  totalStudySeconds: z.number(),
  pauseEvents: z.array(z.object({
    pauseAt: z.number(),
    resumeAt: z.number().nullable(),
  })),
  focusRating: z.number().min(1).max(5),
  learningNote: z.string().optional(),
  userMood: z.string().optional(),
});

export async function processSession(input: z.infer<typeof sessionInputSchema>) {
  const validation = sessionInputSchema.safeParse(input);
  if (!validation.success) {
    throw new Error("Invalid session input");
  }

  const { focusRating, totalStudySeconds } = validation.data;
  
  const totalMinutes = Math.max(0, Math.round(totalStudySeconds / 60));
  
  const moodResult = await detectMoodAndMotivate({ focusRating });

  // displayTime is now handled client-side with translation
  return {
    totalMinutes,
    displayTime: '', // This will be calculated on the client
    mood: moodResult.mood,
    motivationalMessage: moodResult.message,
  };
}
