import { z } from "zod";

export const roleSchema = z.enum(["owner", "editor", "viewer"]);
export const prioritySchema = z.enum(["P1", "P2", "P3"]);

export const taskInputSchema = z.object({
  workspaceId: z.string().uuid(),
  title: z.string().min(1).max(240),
  description: z.string().max(3000).optional(),
  dueAt: z.string().datetime().optional(),
  priority: prioritySchema.default("P2"),
  labels: z.array(z.string().min(1).max(64)).default([])
});

export const calendarEventSchema = z.object({
  googleCalendarId: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  timezone: z.string().default("Europe/Budapest"),
  workspaceId: z.string().uuid().optional(),
  linkedTaskId: z.string().uuid().optional()
});

export const aiParseRequestSchema = z.object({
  workspaceId: z.string().uuid(),
  text: z.string().min(1),
  answers: z.array(z.string()).optional()
});

export const aiResultSchema = z.object({
  type: z.enum(["task", "event"]),
  confidence: z.number().min(0).max(1),
  questions: z.array(z.string()).default([]),
  task: taskInputSchema.partial().optional(),
  event: calendarEventSchema.partial().optional()
});
