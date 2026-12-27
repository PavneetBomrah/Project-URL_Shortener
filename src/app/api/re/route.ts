import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { createShortRoute, normalizeDestination } from "@/lib/routes";

export async function POST(req: NextRequest) {
  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
    }

    const rawDestination =
      typeof body === "object" && body !== null && "destination" in body
        ? body.destination
        : null;
    const destination = normalizeDestination(rawDestination);
    if (!destination) {
      return NextResponse.json(
        { message: "Enter a valid HTTP or HTTPS URL" },
        { status: 400 },
      );
    }

    await connectDB();
    const newRoute = await createShortRoute(destination);
    return NextResponse.json(
      {
        message: "Short link created",
        route: newRoute.route,
        destination: newRoute.destination,
        uses: newRoute.uses,
      },
      { status: 201 },
    );
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Unknown Error";
    console.log("Error: ", errorMessage);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
