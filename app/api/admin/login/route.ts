import { NextResponse } from 'next/server';
import { getSession } from '@/lib/session';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { password } = await request.json();
    const adminHash = process.env.ADMIN_PASSWORD_HASH;
    
    if (!adminHash || !password) {
      return NextResponse.json({ success: false, message: "Server configuration error or missing password." }, { status: 400 });
    }

    const isValid = await bcrypt.compare(password, adminHash);
    
    if (!isValid) {
      return NextResponse.json({ success: false, message: "Incorrect password." }, { status: 401 });
    }

    const session = await getSession();
    session.isLoggedIn = true;
    session.loginTimestamp = Date.now();
    await session.save();

    return NextResponse.json({ success: true, message: "Authenticated successfully." }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: "Internal server error." }, { status: 500 });
  }
}
