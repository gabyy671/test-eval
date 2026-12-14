import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { books } from "@/db/schema";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const bookId = Number(id);
    if (!Number.isInteger(bookId) || bookId <= 0) {
      return NextResponse.json({ error: "Invalid book ID" }, { status: 400 });
    }

    const body = (await request.json()) as {
      titre?: unknown;
      auteur?: unknown;
      resume_notes?: unknown;
    };
    const titre = typeof body.titre === "string" ? body.titre.trim() : "";
    const auteur = typeof body.auteur === "string" ? body.auteur.trim() : "";
    const resume_notes =
      typeof body.resume_notes === "string" ? body.resume_notes.trim() : "";

    /*
    if (typeof body.completed !== "boolean") {
      return NextResponse.json(
        { error: "completed must be a boolean" },
        { status: 400 }
      );
      
    }*/

    const db = getDb();
    const [updated] = await db
      .update(books)
      .set({ titre, auteur, resume_notes })
      .where(eq(books.id, bookId))
      .returning();

    if (!updated) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (err) {
    console.error("PATCH /api/books/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const bookId = Number(id);
    if (!Number.isInteger(bookId) || bookId <= 0) {
      return NextResponse.json({ error: "Invalid book ID" }, { status: 400 });
    }

    const db = getDb();
    const [deleted] = await db
      .delete(books)
      .where(eq(books.id, bookId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json({ deleted: true, id: bookId });
  } catch (err) {
    console.error("DELETE /api/books/[id] error:", err);
    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 },
    );
  }
}
