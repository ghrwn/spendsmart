import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { registrationSchema } from "@/lib/schemas";

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();
    const parsed = registrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: "Please check your name, email, and password." },
        { status: 400 },
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const passwordHash = await hash(parsed.data.password, 12);
    const rows = await getDb().query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING id::text AS id, full_name AS \"fullName\", email",
      [parsed.data.fullName, email, passwordHash],
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "An account with this email already exists." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { user: rows[0], message: "Account created. You can now sign in." },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration failed:", error);
    return NextResponse.json(
      { message: "Unable to create your account right now." },
      { status: 500 },
    );
  }
}
