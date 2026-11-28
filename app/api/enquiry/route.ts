import { NextResponse } from 'next/server';

/**
 * Receives enquiries from the contact form.
 *
 * OWNER TO CONFIGURE: set ENQUIRY_WEBHOOK_URL to wherever enquiries should go
 * (for example a Zapier/Make webhook, a CRM endpoint, or an email-sending service).
 * Until it is set, production requests return an error so the site never tells a
 * visitor their enquiry was sent when it was not.
 */
const MAX = { name: 120, method: 10, contact: 160, service: 120, location: 160, details: 4000 } as const;
type Field = keyof typeof MAX;

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'The enquiry could not be read. Please try again.' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this in.
  if (typeof body.company === 'string' && body.company.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const enquiry = {} as Record<Field, string>;
  for (const key of Object.keys(MAX) as Field[]) {
    const v = typeof body[key] === 'string' ? (body[key] as string).trim() : '';
    enquiry[key] = v.slice(0, MAX[key]);
  }

  if (Object.values(enquiry).every((v) => v === '')) {
    return NextResponse.json({ error: 'Please add at least one detail before sending.' }, { status: 400 });
  }

  const target = process.env.ENQUIRY_WEBHOOK_URL;
  if (!target) {
    if (process.env.NODE_ENV !== 'production') {
      console.info('[enquiry] (dev, not delivered)', enquiry);
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json(
      { error: 'Enquiries cannot be sent from the website yet. Please try again later.' },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString(), source: 'dubaidemolitionwaste.com' }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return NextResponse.json({ error: 'The enquiry could not be sent. Please try again in a moment.' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
