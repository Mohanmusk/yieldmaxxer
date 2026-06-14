import { NextResponse } from "next/server";
import { saveWaitlistSignup, validateWaitlistPayload } from "@/lib/waitlist";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = validateWaitlistPayload(body);

    if (!result.ok) {
      return NextResponse.json({ errors: result.errors }, { status: 400 });
    }

    const { entry, duplicate } = await saveWaitlistSignup(result.data);

    return NextResponse.json({
      success: true,
      duplicate,
      id: entry.id,
    });
  } catch (error) {
    console.error("[waitlist]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
