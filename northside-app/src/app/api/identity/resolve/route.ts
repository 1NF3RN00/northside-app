import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createMiddlewareClient } from '@/lib/middleware/client';

const bodySchema = z.object({
  businessId: z.string().uuid(),
  visitorId: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().min(3).optional(),
  name: z.string().min(1).optional(),
});

export async function POST(request: Request) {
  try {
    const parsed = bodySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid payload', details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { businessId, visitorId, email, phone, name } = parsed.data;
    const client = createMiddlewareClient();

    if (!email && !phone) {
      return NextResponse.json(
        { error: 'email or phone required' },
        { status: 400 },
      );
    }

    const displayName =
      name?.trim() || (email ? email.split('@')[0] : `Lead ${phone}`);

    const lead = await client.createObject({
      objectType: 'lead',
      name: displayName,
      status: 'new',
      metadata: {
        ...(email ? { email: email.toLowerCase() } : {}),
        ...(phone ? { phone } : {}),
        source: 'northside_identity_resolve',
        businessId,
        visitorId,
      },
    });

    return NextResponse.json({
      middlewareLeadId: lead.objectId,
      businessId,
      visitorId,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Identity resolve failed' },
      { status: 500 },
    );
  }
}
