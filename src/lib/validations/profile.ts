import { z } from "zod";

import { roles } from "@/types/auth";

export const profileSchema = z.object({
  id: z.uuid(),
  full_name: z.string(),
  email: z.string(),
  role: z.enum(roles),
  created_at: z.string(),
});

export const profileListSchema = z.array(profileSchema);

export type ProfileRecord = z.infer<typeof profileSchema>;
