import BookCard from "./BookCard";

export default function BookList({ books, onSelect, selectedId }) {
  if (!books.length) {
    return (
      <div className="border border-border rounded-xl bg-(--surface) p-6 text-sm text-text-muted">
        No books yet. Add your first one to start tracking.
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onSelect={onSelect}
          isSelected={book.id === selectedId}
        />
      ))}
    </div>
  );
}