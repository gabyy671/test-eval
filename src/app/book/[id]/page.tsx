import Link from "next/link";
import { redirect } from "next/navigation";
import { getBook, deleteBook } from "@/lib/books";

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bookId = Number(id);

  const book = await getBook(bookId);

  async function deleteBookAndRedirect() {
    "use server";

    await deleteBook(bookId);

    redirect("/");
  }

  return (
    <main>
      <h1>{book.titre}</h1>

      <p>
        <strong>Auteur:</strong> {book.auteur}
      </p>

      <p>
        <strong>Date d&apos;ajout:</strong>{" "}
        {book.date_ajout.toLocaleDateString("fr-FR")}
      </p>

      <h2>Résumé / Notes</h2>
      <p>{book.resume_notes}</p>

      <Link href={`/book/${book.id}/edit`}>Modifier</Link>

      <form action={deleteBookAndRedirect}>
        <button type="submit">Supprimer</button>
      </form>
    </main>
  );
}
