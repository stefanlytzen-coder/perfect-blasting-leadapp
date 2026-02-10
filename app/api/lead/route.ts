import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const payload: unknown = await request.json();
    console.log("=== LEAD PAYLOAD ===");
    console.log(JSON.stringify(payload, null, 2));
    console.log("====================");
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Ugyldig JSON payload" },
      { status: 400 }
    );
  }
}
