"use server";

import { headers } from "next/headers";
import { connectDB } from "@/lib/db";
import { createShortRoute, normalizeDestination } from "@/lib/routes";
import UserRoute from "@/models/UserRoutes";

export type FormState = {
  error?: string;
  shortUrl?: string;
  token?: string;
  destination?: string;
  uses?: number;
};

function getToken(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const input = value.trim();
  if (!input) return null;

  try {
    const pathname = input.includes("://") ? new URL(input).pathname : input;
    const token = pathname.split("/").filter(Boolean).at(-1);
    return token && /^[\w-]{1,64}$/.test(token) ? token : null;
  } catch {
    return null;
  }
}

export async function createShortLink(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const destination = normalizeDestination(formData.get("inputURL"));
  if (!destination)
    return { error: "Enter a valid link starting with http:// or https://." };

  try {
    await connectDB();
    const route = await createShortRoute(destination);
    const requestHeaders = await headers();
    const configuredBase = process.env.NEXT_PUBLIC_BASE_URL?.trim();
    const forwardedHost = requestHeaders
      .get("x-forwarded-host")
      ?.split(",")[0]
      ?.trim();
    const host = forwardedHost || requestHeaders.get("host");
    const forwardedProtocol = requestHeaders
      .get("x-forwarded-proto")
      ?.split(",")[0]
      ?.trim();
    const protocol =
      forwardedProtocol ||
      (process.env.NODE_ENV === "development" ? "http" : "https");
    const baseUrl = configuredBase || (host ? `${protocol}://${host}` : null);

    if (!baseUrl)
      return {
        error: "The short link was saved, but the site address is unavailable.",
      };
    return {
      shortUrl: new URL(`/api/re/${route.route}`, baseUrl).toString(),
      token: route.route,
      destination: route.destination,
      uses: route.uses,
    };
  } catch (error) {
    console.error("Could not create short link:", error);
    return { error: "Could not create the short link. Please try again." };
  }
}

export async function findRoute(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = getToken(formData.get("route"));
  if (!token) return { error: "Enter a valid short link or token." };

  try {
    await connectDB();
    const route = await UserRoute.findOne({ route: token });
    if (!route) return { error: "That short link was not found." };

    return {
      token: route.route,
      destination: route.destination,
      uses: route.uses,
    };
  } catch (error) {
    console.error("Could not look up short link:", error);
    return { error: "Could not look up this short link. Please try again." };
  }
}
