import { NextResponse } from "next/server";
import { saveSurveyResponse, validateSurveyPayload } from "@/lib/survey";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = validateSurveyPayload(body);

    if (!result.ok) {
      return NextResponse.json({ errors: result.errors }, { status: 400 });
    }

    const entry = await saveSurveyResponse(result.data);

    return NextResponse.json({ success: true, id: entry.id });
  } catch (error) {
    console.error("[survey]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
