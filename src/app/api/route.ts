import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ msg: "Status Healthy" }, { status: 200 });
}
