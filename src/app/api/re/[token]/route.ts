import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import UserRoutes from "@/models/UserRoutes";

export async function GET(
  _req: NextRequest,
  context: RouteContext<"/api/re/[token]">,
) {
  try {
    const params = await context.params;
    if (!params.token || params.token.length > 64) {
      return NextResponse.json({ message: "Not Found" }, { status: 404 });
    }

    await connectDB();

    const selectedRoute = await UserRoutes.findOneAndUpdate(
      { route: params.token },
      { $inc: { uses: 1 } },
      { new: true },
    );
    if (!selectedRoute)
      return NextResponse.json({ message: "Not Found" }, { status: 404 });

    let destination: URL;
    try {
      destination = new URL(selectedRoute.destination);
    } catch {
      console.error("Invalid destination stored for route:", params.token);
      return NextResponse.json(
        { message: "Invalid destination" },
        { status: 500 },
      );
    }

    if (destination.protocol !== "http:" && destination.protocol !== "https:") {
      return NextResponse.json(
        { message: "Invalid destination" },
        { status: 500 },
      );
    }

    return NextResponse.redirect(destination.href);
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "Unknown Error";
    console.log("Error: ", errorMessage);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}
