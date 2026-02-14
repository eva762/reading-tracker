import { useState } from "react";
import { useBooks } from "../context/BooksContext";

export default function QuotesSection({ book }) {
  const { addQuote, deleteQuote } = useBooks();
  const [text, setText] = useState("");

  if (!book) return null;

  return (
    <div className="mt-4 flex flex-col gap-4">

      {/* Add Quote */}
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a quote..."
          className="
            flex-1 bg-(--bg) border border-(--border)
            text-(--text-main) rounded-lg px-3 py-2 text-sm
            focus:outline-none focus:ring-2 focus:ring-(--maroon-light)
          "
        />
        <button
          onClick={() => {
            if (text.trim()) {
              addQuote(book.id, text.trim());
              setText("");
            }
          }}
          className="
            bg-(--maroon) hover:bg-(--maroon-light)
            text-(--text-main) px-3 py-2 rounded-lg text-sm
          "
        >
          Add
        </button>
      </div>

      {/* Quotes List */}
      <div className="flex flex-col gap-3">
        {book.quotes?.length === 0 && (
          <p className="text-(--text-muted) text-sm">No quotes yet.</p>
        )}

        {book.quotes?.map((q) => (
          <div
            key={q.id}
            className="
              p-3 rounded-lg bg-(--surface)
              border border-(--border) flex justify-between items-start
            "
          >
            <p className="text-sm">{q.text}</p>

            <button
              onClick={() => deleteQuote(book.id, q.id)}
              className="text-(--text-muted) hover:text-(--maroon-light) text-xs"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}