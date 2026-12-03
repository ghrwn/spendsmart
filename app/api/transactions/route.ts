import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedUserId } from "@/lib/api-auth";
import { getDb } from "@/lib/db";
import { transactionInputSchema } from "@/lib/schemas";

const selectTransactions = `SELECT
  id::text AS id,
  description,
  amount_in_minor_units AS "amountInMinorUnits",
  type,
  category,
  to_char(transaction_date, 'YYYY-MM-DD') AS date
FROM transactions`;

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
            selectTransactions + " WHERE user_id = $1 AND to_char(transaction_date, 'YYYY-MM') = $2 ORDER BY transaction_date DESC, created_at DESC",
            [userId, month],
          )
        : await getDb().query(
            selectTransactions + " WHERE user_id = $1 ORDER BY transaction_date DESC, created_at DESC",
            [userId],
          );

    return NextResponse.json({ transactions: rows });
  } catch (error) {
    console.error("Fetching transactions failed:", error);
    return NextResponse.json({ message: "Unable to load transactions." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json({ message: "Sign in required." }, { status: 401 });
  }

  try {
    const body: unknown = await request.json();
    const parsed = transactionInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ message: "Please check the transaction details." }, { status: 400 });
    }

    const value = parsed.data;
    const rows = await getDb().query(
      `INSERT INTO transactions
        (user_id, description, amount_in_minor_units, type, category, transaction_date)
       VALUES ($1, $2, $3, $4, $5, $6::date)
       RETURNING id::text AS id, description, amount_in_minor_units AS "amountInMinorUnits",
         type, category, to_char(transaction_date, 'YYYY-MM-DD') AS date`,
      [userId, value.description, value.amountInMinorUnits, value.type, value.category, value.date],
    );

    return NextResponse.json({ transaction: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("Creating transaction failed:", error);
    return NextResponse.json({ message: "Unable to save this transaction." }, { status: 500 });
  }
}
