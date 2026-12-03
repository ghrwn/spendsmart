import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserId } from "@/lib/api-auth";
import { getDb } from "@/lib/db";
import { profileInputSchema } from "@/lib/schemas";

export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const rows = await getDb().query(
      'SELECT id::text AS id, full_name AS "fullName", email, created_at AS "createdAt" FROM users WHERE id = $1::uuid LIMIT 1',
      [userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Profile not found." }, { status: 404 });
    }

    return NextResponse.json({ profile: rows[0] });
  } catch (error) {
    console.error("Fetching profile failed:", error);
    return NextResponse.json({ message: "Unable to load your profile." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = profileInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Please provide a name between 2 and 80 characters." }, { status: 400 });
    }

    const rows = await getDb().query(
      'UPDATE users SET full_name = $1, updated_at = now() WHERE id = $2::uuid RETURNING id::text AS id, full_name AS "fullName", email',
      [parsed.data.fullName, userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Profile not found." }, { status: 404 });
    }

    return NextResponse.json({ profile: rows[0] });
  } catch (error) {
    console.error("Updating profile failed:", error);
    return NextResponse.json({ message: "Unable to update your profile." }, { status: 500 });
  }
}
