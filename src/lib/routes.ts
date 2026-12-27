import { nanoid } from "nanoid";
import UserRoute from "@/models/UserRoutes";

export function normalizeDestination(value: unknown): string | null {
  if (typeof value !== "string" || value.trim().length === 0) return null;

  try {
    const destination = new URL(value.trim());
    if (destination.protocol !== "http:" && destination.protocol !== "https:") {
      return null;
    }
    return destination.href;
  } catch {
    return null;
  }
}

export async function createShortRoute(destination: string) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      return await UserRoute.create({ route: nanoid(10), destination });
    } catch (error) {
      const isDuplicateKey =
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === 11000;
      if (!isDuplicateKey || attempt === 4) throw error;
    }
  }

  throw new Error("Could not generate a unique short link");
}
