'use server';

import { eq, desc } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { getDb } from '@/db';
import { books } from '@/db/schema';

// GET ALL BOOKS
export async function getBooks() {
  try {
    const db = getDb();

    const rows = await db
      .select()
      .from(books)
      .orderBy(desc(books.date_ajout));

    return rows;
  } catch (err) {
    console.error('GET books error:', err);
    throw new Error('Database query failed');
  }
}

// GET ONE BOOK
export async function getBook(id: number) {
  try {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid book ID');
    }

    const db = getDb();

    const [book] = await db
      .select()
      .from(books)
      .where(eq(books.id, id));

    if (!book) {
      throw new Error('Book not found');
    }

    return book;
  } catch (err) {
    console.error('GET book error:', err);
    throw err;
  }
}

// CREATE BOOK
export async function createBook(form: FormData) {
  try {
    const titre = String(form.get('titre') || '').trim();
    const auteur = String(form.get('auteur') || '').trim();
    const resume_notes = String(form.get('resume_notes') || '').trim();

    if (!titre || !auteur || !resume_notes) {
      throw new Error('no parameters are optionnable');
    }

    const db = getDb();

    const [created] = await db
      .insert(books)
      .values({ titre, auteur, resume_notes })
      .returning();

    revalidatePath('/');

    return created;
  } catch (err) {
    console.error('POST books error:', err);
    throw err;
  }
}

// UPDATE BOOK
export async function updateBook(form: FormData) {
  try {
    const id = Number(form.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid book ID');
    }

    const titre = String(form.get('titre') || '').trim();
    const auteur = String(form.get('auteur') || '').trim();
    const resume_notes = String(form.get('resume_notes') || '').trim();

    if (!titre || !auteur || !resume_notes) {
      throw new Error('All fields are required');
    }

    const db = getDb();

    const [updated] = await db
      .update(books)
      .set({ titre, auteur, resume_notes })
      .where(eq(books.id, id))
      .returning();

    if (!updated) {
      throw new Error('Book not found');
    }

    revalidatePath('/');
    revalidatePath(`/book/${id}`);

    return updated;
  } catch (err) {
    console.error('PATCH book error:', err);
    throw err;
  }
}

// DELETE BOOK
export async function deleteBook(id: number) {
  try {
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error('Invalid book ID');
    }

    const db = getDb();

    const [deleted] = await db
      .delete(books)
      .where(eq(books.id, id))
      .returning();

    if (!deleted) {
      throw new Error('Book not found');
    }

    revalidatePath('/');
    revalidatePath(`/book/${id}`);

    return { deleted: true, id };
  } catch (err) {
    console.error('DELETE book error:', err);
    throw err;
  }
}
