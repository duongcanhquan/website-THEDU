export const roles = ["admin", "staff", "user"] as const;

export type Role = (typeof roles)[number];

export type UserSession = {
  id: string;
  email: string;
  name: string;
  role: Role;
};
