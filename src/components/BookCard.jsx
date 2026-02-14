export default function BookCard({ book, onSelect, isSelected }) {
  const progress =
    book.totalPages > 0 ? Math.min(100, (book.pagesRead / book.totalPages) * 100) : 0;
  const isFinished = progress === 100;

  return (
    <button
      onClick={() => onSelect(book.id)}
      className={`
        group relative text-left w-full rounded-2xl 
        bg-surface border p-4 flex flex-col gap-4 
        transition-all duration-300 ease-out
        hover:-translate-y-1
        ${
          isSelected
            ? "border-brand shadow-[0_0_25px_rgba(122,31,42,0.35)] ring-1 ring-brand/50"
            : "border-border-subtle hover:border-brand/60 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        }
      `}
    >
      {/* Cover Image with Overlay */}
    {book.cover ? (
        <img 
        src={book.cover} 
        alt={book.title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://via.placeholder.com/300x450?text=No+Cover";
        }}
        />
    ) : (
        <div className="flex h-full w-full items-center justify-center bg-bg text-[10px] text-muted font-bold uppercase tracking-widest text-center p-4">
        {book.title}
        </div>
    )}

      <div className="flex flex-col grow">
        <h3 className="font-bold text-main leading-tight line-clamp-2 group-hover:text-brand-light transition-colors">
          {book.title}
        </h3>
        <p className="text-xs text-muted mt-1.5 font-medium">{book.author}</p>

        {/* Tags */}
        {book.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] px-2 py-0.5 rounded-md bg-bg border border-border-subtle text-muted lowercase tracking-tight"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Progress Section */}
      <div className="mt-auto pt-2">
        <div className="flex justify-between items-end text-[10px] uppercase tracking-wider font-bold mb-2">
          <span className={isFinished ? "text-brand-light" : "text-muted"}>
            {isFinished ? "Completed" : `${Math.round(progress)}% Read`}
          </span>
          <span className="text-muted/60">{book.pagesRead} / {book.totalPages || "?"}</span>
        </div>

        <div className="h-1.5 bg-bg rounded-full overflow-hidden border border-border-subtle">
          <div
            className={`h-full transition-all duration-700 ease-in-out rounded-full ${
              isFinished ? "bg-brand-light shadow-[0_0_8px_rgba(168,50,64,0.6)]" : "bg-brand"
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </button>
  );
}