import { promises as fs } from "fs";
import path from "path";

export type WaitlistSource = "cta" | "modal";

export interface WaitlistEntry {
  id: string;
  email: string;
  name?: string;
  company?: string;
  source: WaitlistSource;
  createdAt: string;
}

export interface WaitlistPayload {
  email: string;
  name?: string;
  company?: string;
  source: WaitlistSource;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "waitlist.json");

export function validateWaitlistPayload(body: unknown):
  | { ok: true; data: WaitlistPayload }
  | { ok: false; errors: Record<string, string> } {
  if (!body || typeof body !== "object") {
    return { ok: false, errors: { form: "Invalid request" } };
  }

  const { email, name, company, source } = body as Record<string, unknown>;
  const errors: Record<string, string> = {};

  if (typeof email !== "string" || !email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_RE.test(email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  if (source !== "cta" && source !== "modal") {
    errors.source = "Invalid source";
  }

  if (source === "modal") {
    if (typeof name !== "string" || !name.trim()) {
      errors.name = "Name is required";
    }
    if (typeof company !== "string" || !company.trim()) {
      errors.company = "Company name is required";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      email: (email as string).trim().toLowerCase(),
      name: typeof name === "string" ? name.trim() : undefined,
      company: typeof company === "string" ? company.trim() : undefined,
      source: source as WaitlistSource,
    },
  };
}

async function readEntries(): Promise<WaitlistEntry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeEntry(entry: WaitlistEntry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const entries = await readEntries();
  entries.push(entry);
  await fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), "utf-8");
}

async function forwardToWebhook(entry: WaitlistEntry): Promise<void> {
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(entry),
  });

  if (!res.ok) {
    throw new Error(`Webhook returned ${res.status}`);
  }
}

export async function saveWaitlistSignup(
  payload: WaitlistPayload
): Promise<{ entry: WaitlistEntry; duplicate: boolean }> {
  const existing = await readEntries();
  const duplicate = existing.some((e) => e.email === payload.email);

  const entry: WaitlistEntry = {
    id: crypto.randomUUID(),
    email: payload.email,
    name: payload.name,
    company: payload.company,
    source: payload.source,
    createdAt: new Date().toISOString(),
  };

  if (!duplicate) {
    await writeEntry(entry);
  }

  await forwardToWebhook(entry);

  return { entry, duplicate };
}
