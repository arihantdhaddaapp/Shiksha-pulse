"use server";

import { z } from "zod";
import { formatDisplayTime } from "./utils";
import { detectMoodAndMotivate } from "@/ai/flows/motivational-mood-detection";

const sessionInputSchema = z.object({
  subject: z.string(),
  startTime: z.number(),
  endTime: z.number(),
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

  const { startTime, endTime, pauseEvents, focusRating } = validation.data;
  const grossDurationMs = endTime - startTime;
  
  const totalPauseMs = pauseEvents.reduce((acc, event) => {
    if (event.resumeAt) {
      return acc + (event.resumeAt - event.pauseAt);
    }
    // If session ends while paused, count pause until end time
    return acc + (endTime - event.pauseAt);
  }, 0);

  const netDurationMs = grossDurationMs - totalPauseMs;
  const totalMinutes = Math.max(0, Math.round(netDurationMs / 60000));
  
  const moodResult = await detectMoodAndMotivate({ focusRating });

  // displayTime is now handled client-side with translation
  return {
    totalMinutes,
    displayTime: '', // This will be calculated on the client
    mood: moodResult.mood,
    motivationalMessage: moodResult.message,
  };
}
