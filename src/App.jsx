import { useState, useMemo } from "react";
import { useBooks } from "./context/BooksContext";
import BookList from "./components/BookList";
import AddBookModal from "./components/AddBookModal";
import BookDetail from "./components/BookDetail";
import StatsPanel from "./components/StatsPanel";
import TagDropdown from "./components/TagsDropDown";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  const { books, streak } = useBooks();
  
  // UI State
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  
  // Filter/Search State
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [filter, setFilter] = useState("all");
  const [selectedTag, setSelectedTag] = useState(null);

  // 1. Derive Global Tags for the Dropdown
  const allTags = useMemo(() => {
    const tags = books.flatMap(b => b.tags || []);
    return [...new Set(tags)].sort();
  }, [books]);

  // 2. The Engine: Memoized Data Processing
  const finalBooks = useMemo(() => {
    let result = books.filter((b) => {
      // Status Filter
      if (filter === "finished") return b.totalPages > 0 && b.pagesRead >= b.totalPages;
      if (filter === "reading") return b.pagesRead > 0 && b.pagesRead < b.totalPages;
      return true;
    });

    // Tag Filter
    if (selectedTag) {
      result = result.filter(b => b.tags?.includes(selectedTag));
    }

    // Search Filter
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(b => 
        b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)
      );
    }

    // Sorting
    return result.sort((a, b) => {
      switch (sort) {
        case "title": return a.title.localeCompare(b.title);
        case "author": return a.author.localeCompare(b.author);
        case "progress": 
          const progA = a.pagesRead / a.totalPages || 0;
          const progB = b.pagesRead / b.totalPages || 0;
          return progB - progA;
        default: return (b.createdAt || 0) - (a.createdAt || 0);
      }
    });
  }, [books, filter, search, sort, selectedTag]);

  // 3. Derive Current Selected Book Object
  const selectedBook = useMemo(() => 
    books.find((b) => b.id === selectedBookId) || null, 
  [books, selectedBookId]);

  // 4. Highlight "Currently Reading" for Hero Section
  const currentlyReading = useMemo(() => 
    books
      .filter((b) => b.pagesRead > 0 && b.pagesRead < b.totalPages)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0],
  [books]);

  return (
    <div className="min-h-screen text-main bg-bg bg-[radial-gradient(circle_at_top,rgba(122,31,42,0.15),transparent_70%)] antialiased">
      <div className="max-w-6xl mx-auto px-6 py-10">
        
        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-4 mb-2">
              <h1 className="text-4xl font-extrabold tracking-tight">Library</h1>
              {streak > 0 && (
                <div className="px-3 py-1 rounded-full bg-surface border border-brand/30 text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 shadow-sm">
                  <span className="text-brand-light animate-pulse">🔥</span>
                  <span>{streak} Day Streak</span>
                </div>
              )}
            </div>
            <p className="text-muted font-medium">Curate your thoughts, track your progress.</p>
          </div>

          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-brand hover:bg-brand-light text-main px-6 py-3 rounded-2xl text-sm font-bold transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-brand/20"
          >
            + Add New Book
          </button>
        </header>

        {/* HERO FEATURE */}
        {currentlyReading && (
          <div className="mb-10 p-6 rounded-3xl bg-surface border border-border-subtle flex flex-col md:flex-row md:items-center justify-between gap-6 group">
            <div className="flex gap-5 items-center">
              <div className="w-1.5 h-12 bg-brand rounded-full shadow-[0_0_15px_rgba(122,31,42,0.5)]" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted font-bold mb-1">Jump Back In</p>
                <h3 className="font-bold text-xl group-hover:text-brand-light transition-colors">{currentlyReading.title}</h3>
                <p className="text-sm text-muted">{currentlyReading.author}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedBookId(currentlyReading.id)}
              className="bg-brand/10 hover:bg-brand text-brand hover:text-main px-6 py-2.5 rounded-xl text-xs font-bold transition-all border border-brand/20"
            >
              Continue Reading →
            </button>
          </div>
        )}

        {/* CONTROLS BAR */}
        <div className="flex flex-col gap-6 mb-10">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search */}
            <div className="relative flex-grow md:flex-grow-0">
              <input
                type="text"
                placeholder="Find a book..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-surface border border-border-subtle text-main rounded-2xl px-5 py-3 text-sm w-full md:w-80 focus:ring-2 focus:ring-brand/40 outline-none transition-all"
              />
            </div>

            {/* Tag Dropdown */}
            <TagDropdown 
              allTags={allTags} 
              selectedTag={selectedTag} 
              onTagSelect={setSelectedTag} 
            />

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 bg-surface px-3 py-1 rounded-2xl border border-border-subtle">
               <span className="text-[10px] font-bold text-muted uppercase ml-2">Sort</span>
               <select
                 value={sort}
                 onChange={(e) => setSort(e.target.value)}
                 className="bg-transparent text-main py-2 text-xs font-bold focus:outline-none cursor-pointer"
               >
                 <option value="recent">Recently Added</option>
                 <option value="title">Alphabetical</option>
                 <option value="progress">Reading Progress</option>
               </select>
            </div>
          </div>

          {/* Filter Tabs & Active Tag Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle/50 pt-6">
            <div className="flex bg-surface p-1.5 rounded-2xl border border-border-subtle">
              {["all", "reading", "finished"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                    filter === f ? "bg-brand text-main shadow-lg" : "text-muted hover:text-main"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {selectedTag && (
              <button 
                onClick={() => setSelectedTag(null)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand/10 border border-brand/30 text-brand-light text-[10px] font-bold uppercase tracking-widest hover:bg-brand/20 transition-all"
              >
                Filtered: #{selectedTag} <span className="text-sm">×</span>
              </button>
            )}
          </div>
        </div>

        {/* MAIN LAYOUT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr,340px] gap-10">
          <main className="min-w-0">
            {finalBooks.length > 0 ? (
              <BookList 
                books={finalBooks} 
                onSelect={setSelectedBookId} 
                selectedId={selectedBookId} 
              />
            ) : (
              <div className="py-32 text-center border-2 border-dashed border-border-subtle rounded-[2rem] bg-surface/30">
                <p className="text-muted font-medium mb-2">No volumes found in this section.</p>
                <button onClick={() => {setSearch(""); setSelectedTag(null); setFilter("all");}} className="text-brand-light text-xs font-bold hover:underline">Clear all filters</button>
              </div>
            )}
          </main>

          <aside className="space-y-8">
            <StatsPanel books={books} />
            
            {/* Small Help Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-surface to-brand/5 border border-border-subtle">
              <h4 className="text-sm font-bold mb-2">Reading Tip</h4>
              <p className="text-xs text-muted leading-relaxed">
                Consistent reading, even just 10 pages a day, significantly increases retention and focus.
              </p>
            </div>
          </aside>
        </div>
      </div>

      {/* GLOBAL MODALS */}
      <BookDetail 
        book={selectedBook} 
        onClose={() => setSelectedBookId(null)} 
        onTagClick={(tag) => {
          setSelectedTag(tag);
          setSelectedBookId(null); // Close modal when filtering by tag
        }}
      />

      {isAddOpen && (
        <AddBookModal onClose={() => setIsAddOpen(false)} />
      )}
      
      <Analytics />
    </div>
  );
}