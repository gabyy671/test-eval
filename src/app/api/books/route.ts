import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { books } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const rows = await db.select().from(books).orderBy(desc(books.date_ajout));
    return NextResponse.json(rows);
  } catch (err) {
    console.error("GET /api/tasks error:", err);
    return NextResponse.json(
      { error: "Database query failed" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      titre?: unknown;
      auteur?: unknown;
      resume_notes?: unknown;
    };
    const titre = typeof body.titre === "string" ? body.titre.trim() : "";
    const auteur = typeof body.auteur === "string" ? body.auteur.trim() : "";
    const resume_notes =
      typeof body.resume_notes === "string" ? body.resume_notes.trim() : "";

    if (!titre || !auteur || !resume_notes) {
      return NextResponse.json(
        { error: "no parameters are optionnable" },
        { status: 400 },
      );
    }

    const db = getDb();
    const [created] = await db
      .insert(books)
      .values({ titre, auteur, resume_notes })
      .returning();

    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error("POST /api/tasks error:", err);
    return NextResponse.json(
      { error: "Failed to create task" },
      { status: 500 },
    );
  }
}
