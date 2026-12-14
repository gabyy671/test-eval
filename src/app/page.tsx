import { getBooks } from "@/lib/books";
import { type Book } from "@/db/schema";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialBooks: Book[] = [];

  try {
    initialBooks = await getBooks();
  } catch (err) {
    console.error("Failed to fetch books:", err);
  }

  return (
    <main>
      <h1>My Library</h1>

      <Link href="/book/new">Create a new book</Link>

      <ul>
        {initialBooks.map((book) => (
          <li key={book.id}>
            <h2>{book.titre}</h2>
            <Link href={`/book/${book.id}`}>Read more</Link>
            {" | "}
            <Link href={`/book/${book.id}/edit`}>Edit</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
