type BookFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  book?: {
    titre: string;
    auteur: string;
    resume_notes: string;
  };
  buttonText: string;
};

export function BookForm({ action, book, buttonText }: BookFormProps) {
  return (
    <form action={action}>
      <div>
        <label htmlFor="titre">Titre:</label>
        <input
          id="titre"
          name="titre"
          type="text"
          defaultValue={book?.titre || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="auteur">Auteur:</label>
        <input
          id="auteur"
          name="auteur"
          type="text"
          defaultValue={book?.auteur || ""}
          required
        />
      </div>

      <div>
        <label htmlFor="resume_notes">Résumé / Notes:</label>
        <textarea
          id="resume_notes"
          name="resume_notes"
          defaultValue={book?.resume_notes || ""}
          required
        />
      </div>

      <button type="submit">{buttonText}</button>
    </form>
  );
}
