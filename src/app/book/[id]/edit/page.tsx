import Link from "next/link";
import { redirect } from "next/navigation";
import { getBook, updateBook } from "@/lib/books";
import { BookForm } from "@/components/BookForm";

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const bookId = Number(id);

  const book = await getBook(bookId);

  async function updateBookAndRedirect(form: FormData) {
    "use server";

    const formData = new FormData();
    formData.set("id", String(bookId));
    formData.set("titre", String(form.get("titre") || ""));
    formData.set("auteur", String(form.get("auteur") || ""));
    formData.set("resume_notes", String(form.get("resume_notes") || ""));

    await updateBook(formData);

    redirect(`/book/${bookId}`);
  }

  return (
    <main>
      <h1>Modifier le livre</h1>

      <BookForm
        action={updateBookAndRedirect}
        book={book}
        buttonText="Enregistrer les modifications"
      />

      <Link href={`/book/${bookId}`}>Annuler</Link>
    </main>
  );
}
