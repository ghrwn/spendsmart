import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserId } from "@/lib/api-auth";
import { query } from "@/lib/db";
import { transactionInputSchema } from "@/lib/schemas";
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
      return NextResponse.json({ message: "Invalid transaction ID." }, { status: 400 });
    }
    const body: unknown = await request.json();
    const parsed = transactionInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Please check the transaction details." }, { status: 400 });
    }

    const value = parsed.data;
    const rows = await query(
      `UPDATE transactions
       SET description = $1, amount_in_minor_units = $2, type = $3,
           category = $4, transaction_date = $5::date, updated_at = now()
       WHERE id = $6::uuid AND user_id = $7
       RETURNING id::text AS id, description, amount_in_minor_units AS "amountInMinorUnits",
         type, category, to_char(transaction_date, 'YYYY-MM-DD') AS date`,
      [value.description, value.amountInMinorUnits, value.type, value.category, value.date, id, userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Transaction not found." }, { status: 404 });
    }

    return NextResponse.json({ transaction: rows[0] });
  } catch (error) {
    console.error("Updating transaction failed:", error);
    return NextResponse.json({ message: "Unable to update this transaction." }, { status: 500 });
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
      return NextResponse.json({ message: "Invalid transaction ID." }, { status: 400 });
    }
    const rows = await query(
      "DELETE FROM transactions WHERE id = $1::uuid AND user_id = $2 RETURNING id::text AS id",
      [id, userId],
    );

    if (rows.length === 0) {
      return NextResponse.json({ message: "Transaction not found." }, { status: 404 });
    }

    return NextResponse.json({ message: "Transaction deleted." });
  } catch (error) {
    console.error("Deleting transaction failed:", error);
    return NextResponse.json({ message: "Unable to delete this transaction." }, { status: 500 });
  }
}
