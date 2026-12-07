import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserId } from "@/lib/api-auth";
import { query } from "@/lib/db";
import { budgetInputSchema } from "@/lib/schemas";
import { z } from "zod";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    if (!z.uuid().safeParse(id).success) {
      return NextResponse.json({ message: "Invalid budget ID." }, { status: 400 });
    }
    const body: unknown = await request.json();
    const parsed = budgetInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Please check the budget details." }, { status: 400 });
    }

    const value = parsed.data;
    const rows = await query(
      `UPDATE budgets
       SET category = $1, month = $2, limit_in_minor_units = $3, updated_at = now()
       WHERE id = $4::uuid AND user_id = $5
       RETURNING id::text AS id, category, month, limit_in_minor_units AS "limitInMinorUnits"`,
      [value.category, value.month, value.limitInMinorUnits, id, userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Budget not found." }, { status: 404 });
    }

    return NextResponse.json({ budget: rows[0] });
  } catch (error) {
    console.error("Updating budget failed:", error);
    return NextResponse.json({ message: "Unable to update this budget." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    if (!z.uuid().safeParse(id).success) {
      return NextResponse.json({ message: "Invalid budget ID." }, { status: 400 });
    }
    const rows = await query(
      "DELETE FROM budgets WHERE id = $1::uuid AND user_id = $2 RETURNING id::text AS id",
      [id, userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Budget not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Budget deleted." });
  } catch (error) {
    console.error("Deleting budget failed:", error);
    return NextResponse.json({ message: "Unable to delete this budget." }, { status: 500 });
  }
}
