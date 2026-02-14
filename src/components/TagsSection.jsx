import { useState } from "react";
import { useBooks } from "../context/BooksContext";

export default function TagsSection({ book, onTagClick }) {
  const { updateBook } = useBooks();
  const [input, setInput] = useState("");

  const tags = book?.tags || [];

  const addTag = (e) => {
    e.preventDefault();
    const newTag = input.trim().toLowerCase();
    
    // Logic: Only add if tag has content and isn't already on this specific book
    if (newTag && !tags.includes(newTag)) {
      updateBook(book.id, { tags: [...tags, newTag] });
      setInput("");
    }
  };

  const removeTag = (e, tagToRemove) => {
    e.stopPropagation(); // Don't trigger the filter when just deleting
    updateBook(book.id, { 
      tags: tags.filter((t) => t !== tagToRemove) 
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            onClick={() => onTagClick?.(tag)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg border border-border-subtle text-[10px] font-bold uppercase tracking-wider text-main group cursor-pointer hover:border-brand transition-all"
          >
            {tag}
            <button
              type="button"
              onClick={(e) => removeTag(e, tag)}
              className="text-muted hover:text-brand-light transition-colors ml-1"
            >
              ✕
            </button>
          </span>
        ))}
      </div>

      <form onSubmit={addTag} className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="New tag..."
          className="w-full bg-bg border border-border-subtle rounded-xl px-4 py-2 text-xs text-main focus:ring-1 focus:ring-brand outline-none transition-all placeholder:text-muted/30"
        />
        <button 
          type="submit"
          className="absolute right-2 top-1.5 px-2 py-0.5 rounded-md bg-surface text-[10px] font-bold text-muted hover:text-brand transition-colors border border-border-subtle"
        >
          ADD
        </button>
      </form>
    </div>
  );
}