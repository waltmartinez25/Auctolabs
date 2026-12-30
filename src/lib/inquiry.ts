/**
 * Sends a website inquiry to the n8n "Site Inquiry" workflow, which stores it in
 * the always-on leads Postgres and emails the owner. This replaces the old
 * direct Supabase insert (that project pauses when idle, which silently dropped
 * leads).
 */
const INQUIRY_URL = 'https://n8n.auctolabs.com/webhook/site-inquiry';

export interface InquiryPayload {
  source: string;
  message: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  company?: string;
  website?: string;
}

/** Resolves true only when the server confirmed it saved the inquiry. */
export async function submitInquiry(payload: InquiryPayload): Promise<boolean> {
  try {
    const res = await fetch(INQUIRY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}
