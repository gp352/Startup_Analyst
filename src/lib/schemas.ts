import { z } from "zod";

export const formSchema = z.object({
  pitchDeck: z.string().min(50, { message: "Pitch deck content must be at least 50 characters." }),
  callTranscript: z.string().min(50, { message: "Call transcript must be at least 50 characters." }),
  founderUpdates: z.string().optional(),
  publicData: z.string().optional(),
  sector: z.string().min(2, { message: "Sector must be at least 2 characters." }),
  location: z.string().min(2, { message: "Location must be at least 2 characters." }),
  weights: z.object({
    team: z.number().min(0).max(10),
    market: z.number().min(0).max(10),
    product: z.number().min(0).max(10),
    traction: z.number().min(0).max(10),
  }),
});
