export type WaitlistSource = "cta" | "modal";

export interface WaitlistSubmitData {
  email: string;
  name?: string;
  company?: string;
  source: WaitlistSource;
}

export interface WaitlistSubmitResult {
  success: boolean;
  duplicate?: boolean;
  errors?: Record<string, string>;
  error?: string;
}

export async function submitWaitlist(
  data: WaitlistSubmitData
): Promise<WaitlistSubmitResult> {
  const res = await fetch("/api/waitlist", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const json = await res.json();

  if (!res.ok) {
    return {
      success: false,
      errors: json.errors,
      error: json.error ?? "Submission failed",
    };
  }

  return { success: true, duplicate: json.duplicate };
}
