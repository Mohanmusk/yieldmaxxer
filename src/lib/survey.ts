import { promises as fs } from "fs";
import path from "path";

export interface SurveyPayload {
  email: string;
  q1: string;
  q2: string;
  q3: string;
}

export interface SurveyEntry extends SurveyPayload {
  id: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "surveys.json");

export function validateSurveyPayload(body: unknown):
  | { ok: true; data: SurveyPayload }
  | { ok: false; errors: Record<string, string> } {
  if (!body || typeof body !== "object") {
    return { ok: false, errors: { form: "Invalid request" } };
  }

  const { email, q1, q2, q3 } = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  if (typeof email !== "string" || !email.trim()) {
    errors.email = "Email is required";
  }
  if (typeof q1 !== "string" || !q1.trim()) {
    errors.q1 = "Answer required";
  }
  if (typeof q2 !== "string" || !q2.trim()) {
    errors.q2 = "Answer required";
  }
  if (typeof q3 !== "string") {
    errors.q3 = "Invalid answer";
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      email: (email as string).trim().toLowerCase(),
      q1: (q1 as string).trim(),
      q2: (q2 as string).trim(),
      q3: typeof q3 === "string" ? q3.trim() : "",
    },
  };
}

async function readEntries(): Promise<SurveyEntry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSurveyResponse(
  payload: SurveyPayload
): Promise<SurveyEntry> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const entries = await readEntries();

  const entry: SurveyEntry = {
    id: crypto.randomUUID(),
    ...payload,
    createdAt: new Date().toISOString(),
  };

  entries.push(entry);
  await fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), "utf-8");

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "survey", ...entry }),
    });
  }

  return entry;
}
