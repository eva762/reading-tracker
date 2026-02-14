import { useState } from "react";
import { useBooks } from "../context/BooksContext";

export default function AddBookModal({ onClose }) {
  const { addBook } = useBooks();
  const [form, setForm] = useState({
    title: "",
    author: "",
    totalPages: "",
    cover: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return;

    addBook({
      title: form.title.trim(),
      author: form.author.trim(),
      totalPages: Number(form.totalPages) || 0,
      cover: form.cover.trim(),
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-(--surface) border border-(--border) rounded-2xl w-full max-w-md p-6 shadow-xl animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Add a Book</h2>
          <button
            onClick={onClose}
            className="text-(--text-muted) hover:text-(--text-main) text-sm"
          >
            Close
          </button>
        </div>

        

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {/* Title */}
          <div>
            <label className="block mb-1 text-(--text-muted)">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full bg-(--bg) border border-(--border) rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-(--maroon-light)"
              required
            />
          </div>

          {/* Author */}
          <div>
            <label className="block mb-1 text-(--text-muted)">Author</label>
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              className="w-full bg-(--bg) border border-(--border) rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-(--maroon-light)"
            />
          </div>

          {/* Total Pages */}
          <div>
            <label className="block mb-1 text-(--text-muted)">Total pages</label>
            <input
              type="number"
              name="totalPages"
              value={form.totalPages}
              onChange={handleChange}
              className="w-full bg-(--bg) border border-(--border) rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-(--maroon-light)"
            />
          </div>

          {/* Cover URL */}
          <div>
            <label className="block mb-1 text-(--text-muted)">Cover URL (optional)</label>
            <input
              name="cover"
              value={form.cover}
              onChange={handleChange}
              className="w-full bg-(--bg) border border-(--border) rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-(--maroon-light)"
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="
              w-full 
              bg-(--maroon) 
              hover:bg-(--maroon-light) 
              text-(--text-main) 
              rounded-lg py-2 font-medium mt-2 
              transition-all
            "
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}