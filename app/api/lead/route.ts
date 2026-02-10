import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  serviceSlug: string;
  answers: Record<string, string | boolean>;
  timestamp: string;
  utm: {
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    utm_content?: string;
    utm_term?: string;
    source: string;
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: LeadPayload = await request.json();

    // Validate required fields
    if (!body.serviceSlug) {
      return NextResponse.json(
        { ok: false, error: "Mangler service" },
        { status: 400 }
      );
    }

    if (!body.answers?.name) {
      return NextResponse.json(
        { ok: false, error: "Navn er påkrævet" },
        { status: 400 }
      );
    }

    if (!body.answers?.phone) {
      return NextResponse.json(
        { ok: false, error: "Telefon er påkrævet" },
        { status: 400 }
      );
    }

    if (!body.answers?.lokation) {
      return NextResponse.json(
        { ok: false, error: "Postnr/by er påkrævet" },
        { status: 400 }
      );
    }

    // Log the payload (for now)
    console.log("=== NEW LEAD ===");
    console.log("Service:", body.serviceSlug);
    console.log("Timestamp:", body.timestamp);
    console.log("Source:", body.utm?.source);
    console.log("UTM:", JSON.stringify(body.utm, null, 2));
    console.log("Answers:", JSON.stringify(body.answers, null, 2));
    console.log("================");

    // Success response
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Der opstod en fejl. Prøv igen." },
      { status: 500 }
    );
  }
}
