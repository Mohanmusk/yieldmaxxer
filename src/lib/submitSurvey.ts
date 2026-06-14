export interface SurveySubmitData {
  email: string;
  q1: string;
  q2: string;
  q3: string;
}

export async function submitSurvey(data: SurveySubmitData): Promise<boolean> {
  const res = await fetch("/api/waitlist/survey", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.ok;
}
