import { z } from 'zod';

export const tripPlanSchema = z.object({
  country: z.string().min(1, "Country is required."),
  duration: z.coerce 
    .number()
    .int("Duration must be a whole number of days.")
    .positive("Duration must be at least 1 day.")
    .min(1, "Duration is required."),
  groupType: z.string().min(1, "Group type is required."),
  travelStyle: z.string().min(1, "Travel style is required."),
  interests: z.string().min(1, "Interests are required."),
  budgetEstimate: z.string().min(1, "Budget estimate is required."),
});

export type TripPlanData = z.infer<typeof tripPlanSchema>;