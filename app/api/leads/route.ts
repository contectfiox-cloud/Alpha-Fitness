import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ success: false, errors: { name: "Valid name is required" } }, { status: 400 });
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone || typeof phone !== 'string' || !phoneRegex.test(phone)) {
      return NextResponse.json({ success: false, errors: { phone: "Please enter a valid 10-digit mobile number." } }, { status: 400 });
    }

    const ipAddress = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';

    // 1. Save to Prisma
    const lead = await prisma.lead.create({
      data: {
        name: name.trim(),
        phone: phone.trim(),
        ipAddress: ipAddress,
      }
    });

    // Forward to Google Sheets Web App if URL is configured
    const googleSheetUrl = process.env.GOOGLE_SHEET_WEB_APP_URL;
    if (googleSheetUrl) {
      // Background submission to prevent blocking/timeouts
      fetch(googleSheetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          timestamp: new Date().toISOString(),
        }),
      }).catch(sheetError => {
      });
    }

    return NextResponse.json({ success: true, message: "Lead captured successfully.", leadId: lead.id }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
