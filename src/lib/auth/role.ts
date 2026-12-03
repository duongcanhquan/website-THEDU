import { z } from "zod";

import { roles, type Role } from "@/types/auth";

const roleSchema = z.enum(roles);

const metadataSchema = z
  .object({
    role: z.unknown().optional(),
    full_name: z.unknown().optional(),
  })
  .passthrough();

type AuthMetadata = {
  app_metadata: unknown;
  user_metadata: unknown;
};

export function readRole(user: AuthMetadata): Role | null {
  const sources = [user.app_metadata, user.user_metadata];
  for (const source of sources) {
    const parsed = metadataSchema.safeParse(source);
    if (!parsed.success) continue;
    const role = roleSchema.safeParse(parsed.data.role);
    if (role.success) return role.data;
  }
  return null;
}

export function readDisplayName(user: AuthMetadata, email: string): string {
  const parsed = metadataSchema.safeParse(user.user_metadata);
  if (parsed.success && typeof parsed.data.full_name === "string") {
    const name = parsed.data.full_name.trim();
    if (name.length > 0) return name;
  }
  return email || "Người dùng";
}

export function isStaffRole(role: Role | null): role is "admin" | "staff" {
  return role === "admin" || role === "staff";
}

const profileRoleSchema = z.object({
  role: z.enum(roles),
});

export function parseProfileRole(input: unknown): Role | null {
  const parsed = profileRoleSchema.safeParse(input);
  return parsed.success ? parsed.data.role : null;
}
