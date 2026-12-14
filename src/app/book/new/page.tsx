import Link from "next/link";
import { redirect } from "next/navigation";
import { createBook } from "@/lib/books";
import { BookForm } from "@/components/BookForm";

export default function NewBookPage() {
  async function createBookAndRedirect(form: FormData) {
    "use server";

    const titre = String(form.get("titre") || "");
    const auteur = String(form.get("auteur") || "");
    const resume_notes = String(form.get("resume_notes") || "");

    if (!titre.trim() || !resume_notes.trim() || !auteur.trim()) {
      throw new Error("Impossible d'ajouter le livre.");
    }

    await createBook(form);

    redirect("/");
  }

  return (
    <main>
      <h1>Créer un nouveau livre</h1>

      <BookForm action={createBookAndRedirect} buttonText="Créer le livre" />

      <Link href="/">Annuler</Link>
    </main>
  );
}
