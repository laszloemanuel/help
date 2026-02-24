import { z } from "zod";

export const googleRangeSchema = z.object({
  from: z.string().datetime(),
  to: z.string().datetime(),
  timezone: z.string().default("Europe/Budapest")
});

export async function importRange(input: unknown) {
  return googleRangeSchema.parse(input);
}
