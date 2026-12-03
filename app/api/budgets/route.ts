import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserId } from "@/lib/api-auth";
import { getDb } from "@/lib/db";
import { budgetInputSchema } from "@/lib/schemas";

const selectBudgets = `SELECT
  id::text AS id,
  category,
  month,
  limit_in_minor_units AS "limitInMinorUnits"
FROM budgets`;

export async function GET(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const month = request.nextUrl.searchParams.get("month");
    const rows =
      month && /^\d{4}-(0[1-9]|1[0-2])$/.test(month)
        ? await getDb().query(
            selectBudgets + " WHERE user_id = $1 AND month = $2 ORDER BY category",
            [userId, month],
          )
        : await getDb().query(
            selectBudgets + " WHERE user_id = $1 ORDER BY month DESC, category",
            [userId],
          );

    return NextResponse.json({ budgets: rows });
  } catch (error) {
    console.error("Fetching budgets failed:", error);
    return NextResponse.json({ message: "Unable to load budgets." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = budgetInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Please check the budget details." }, { status: 400 });
    }

    const value = parsed.data;
    const rows = await getDb().query(
      `INSERT INTO budgets (user_id, category, month, limit_in_minor_units)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, category, month) DO NOTHING
       RETURNING id::text AS id, category, month, limit_in_minor_units AS "limitInMinorUnits"`,
      [userId, value.category, value.month, value.limitInMinorUnits],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "A budget for this category and month already exists." }, { status: 409 });
    }

    return NextResponse.json({ budget: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Creating budget failed:", error);
    return NextResponse.json({ message: "Unable to save this budget." }, { status: 500 });
  }
}
