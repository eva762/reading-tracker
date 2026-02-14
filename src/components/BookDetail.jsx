import { useBooks } from "../context/BooksContext";
import { useState, useEffect } from "react";
import StarRating from "./StarRating";
import QuotesSection from "./QuotesSection";
import TagsSection from "./TagsSection";

export default function BookDetail({ book, onClose }) {
  const { updateBook, deleteBook } = useBooks();
  const [notes, setNotes] = useState("");
  const [tab, setTab] = useState("details");
  const [isSaving, setIsSaving] = useState(false);
  
  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: "", author: "", totalPages: 0, cover: "" });

  useEffect(() => {
    if (book) {
      setNotes(book.notes || "");
      setEditForm({ title: book.title, author: book.author, totalPages: book.totalPages, cover: book.cover || "" });
    }
  }, [book?.id]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!book) return null;

  const progress = book.totalPages > 0 ? Math.min(100, (book.pagesRead / book.totalPages) * 100) : 0;

  const handleNotesBlur = () => {
    if (notes !== book.notes) {
      setIsSaving(true);
      updateBook(book.id, { notes });
      setTimeout(() => setIsSaving(false), 1000);
    }
  };

  const handleSaveInfo = () => {
    updateBook(book.id, editForm);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to remove "${book.title}"? This cannot be undone.`)) {
      deleteBook(book.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto border border-border-subtle rounded-3xl bg-surface shadow-2xl animate-scale-in" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-8 bg-surface/80 backdrop-blur-md border-b border-border-subtle">
          <div className="min-w-0 flex-1">
            {isEditing ? (
              <div className="space-y-2 pr-4">
                <input 
                  className="w-full bg-bg border border-border-subtle rounded-lg px-3 py-1 text-xl font-bold text-main outline-none focus:border-brand"
                  value={editForm.title}
                  onChange={e => setEditForm({...editForm, title: e.target.value})}
                />
                <input 
                  className="w-full bg-bg border border-border-subtle rounded-lg px-3 py-1 text-sm text-brand-light outline-none focus:border-brand"
                  value={editForm.author}
                  onChange={e => setEditForm({...editForm, author: e.target.value})}
                />
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-main truncate">{book.title}</h2>
                <p className="text-base text-brand-light font-medium mt-1">{book.author}</p>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => isEditing ? handleSaveInfo() : setIsEditing(true)}
              className={`p-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                isEditing ? "bg-brand text-main" : "bg-bg text-muted hover:text-main border border-border-subtle"
              }`}
            >
              {isEditing ? "Save" : "Edit Info"}
            </button>
            <button onClick={onClose} className="p-2.5 rounded-full bg-bg hover:bg-border-subtle text-muted transition-all hover:rotate-90 border border-border-subtle">✕</button>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {isEditing ? (
            /* EDIT VIEW */
            <div className="space-y-6 animate-fade-in">
              <div className="bg-bg p-6 rounded-2xl border border-border-subtle space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted">Total Pages in Volume</label>
                <input 
                  type="number"
                  className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-main outline-none focus:ring-2 focus:ring-brand/50"
                  value={editForm.totalPages}
                  onChange={e => setEditForm({...editForm, totalPages: Number(e.target.value)})}
                />
              </div>

              <div className="bg-bg p-6 rounded-2xl border border-border-subtle space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted">
                Cover Image URL
                </label>
                <div className="flex gap-4">
                {/* Live Preview of the new URL */}
                <div className="w-16 h-24 bg-surface rounded-lg border border-border-subtle overflow-hidden flex-shrink-0">
                    {editForm.cover ? (
                    <img src={editForm.cover} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-muted/40">No Image</div>
                    )}
                </div>
                
                <div className="flex-1 space-y-2">
                    <input 
                    type="text"
                    placeholder="https://example.com/cover.jpg"
                    className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-xs text-main outline-none focus:ring-2 focus:ring-brand/50"
                    value={editForm.cover}
                    onChange={e => setEditForm({...editForm, cover: e.target.value})}
                    />
                    <p className="text-[9px] text-muted leading-tight">
                    Paste a direct link to a JPG or PNG image.
                    </p>
                </div>
                </div>
            </div>

            <div className="bg-bg p-6 rounded-2xl border border-border-subtle space-y-4">
                <label className="text-[10px] font-bold uppercase tracking-widest text-muted">Total Pages</label>
                <input 
                type="number"
                className="w-full bg-surface border border-border-subtle rounded-xl px-4 py-3 text-main outline-none focus:ring-2 focus:ring-brand/50"
                value={editForm.totalPages}
                onChange={e => setEditForm({...editForm, totalPages: Number(e.target.value)})}
                />
            </div>
              
              <div className="pt-10 border-t border-border-subtle">
                <p className="text-xs text-muted mb-4">Danger Zone</p>
                <button 
                  onClick={handleDelete}
                  className="w-full py-4 rounded-2xl border border-brand/20 text-brand hover:bg-brand hover:text-main font-bold text-xs uppercase tracking-widest transition-all"
                >
                  Delete Book from Library
                </button>
              </div>
            </div>
          ) : (
            /* STANDARD VIEW (Tabs) */
            <>
              <div className="flex p-1.5 bg-bg rounded-2xl border border-border-subtle">
                {["details", "quotes"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${
                      tab === t ? "bg-surface text-brand shadow-md" : "text-muted hover:text-main"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {tab === "details" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
                  <div className="space-y-6">
                    <div className="bg-bg p-6 rounded-2xl border border-border-subtle space-y-6">
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Reading Status</span>
                         <StarRating value={book.rating} onChange={(r) => updateBook(book.id, { rating: r })} size="md" />
                      </div>
                      <div className="space-y-4">
                        <input 
                          type="range" min="0" max={book.totalPages || 100} value={book.pagesRead}
                          onChange={(e) => updateBook(book.id, { pagesRead: Number(e.target.value) })}
                          className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-brand"
                        />
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <input
                              type="number" value={book.pagesRead}
                              onChange={(e) => updateBook(book.id, { pagesRead: Number(e.target.value) })}
                              className="w-20 bg-surface border border-border-subtle rounded-xl px-3 py-2 text-sm text-main focus:ring-2 focus:ring-brand/50 outline-none"
                            />
                            <span className="text-xs text-muted font-medium">of {book.totalPages} pages</span>
                          </div>
                          <span className="text-xl font-mono text-brand-light font-bold">{Math.round(progress)}%</span>
                        </div>
                      </div>
                    </div>
                    <TagsSection book={book} />
                  </div>

                  <div className="flex flex-col space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Personal Notes</span>
                      {isSaving && <span className="text-[10px] text-brand-light animate-pulse italic">Auto-saving...</span>}
                    </div>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      onBlur={handleNotesBlur}
                      placeholder="Type your reflections here..."
                      className="w-full flex-1 min-h-[250px] bg-bg border border-border-subtle rounded-2xl p-5 text-sm leading-relaxed text-main focus:ring-2 focus:ring-brand/50 outline-none resize-none transition-all shadow-inner"
                    />
                  </div>
                </div>
              ) : (
                <div className="animate-fade-in min-h-[400px]">
                  <QuotesSection book={book} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}