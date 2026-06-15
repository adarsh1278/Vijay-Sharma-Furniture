import { serverConfig } from "@/lib/config";

export function verifyCredentials(email: string, password: string): boolean {
  const emailMatches = email.trim().toLowerCase() === serverConfig.adminEmail.trim().toLowerCase();
  const passwordMatches = password === serverConfig.adminPassword;
  return emailMatches && passwordMatches;
}

export async function requireSession() {
  const { getSession } = await import("./session");
  const session = await getSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
