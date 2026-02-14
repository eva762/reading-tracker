import { useState } from "react";

export default function TagDropdown({ allTags, selectedTag, onTagSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all
          ${isOpen || selectedTag 
            ? "bg-brand border-brand text-main shadow-lg shadow-brand/20" 
            : "bg-surface border-border-subtle text-muted hover:border-brand"}
        `}
      >
        <span>{selectedTag ? `#${selectedTag}` : "Browse Tags"}</span>
        <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Invisible backdrop to close when clicking outside */}
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          
          <div className="absolute left-0 mt-2 w-64 p-4 z-20 bg-surface border border-border-subtle rounded-2xl shadow-2xl animate-scale-in">
            <p className="text-[10px] font-bold text-muted uppercase tracking-widest mb-3">Library Taxonomy</p>
            
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
              {allTags.length > 0 ? (
                <>
                  {/* Clear Filter Option */}
                  <button
                    onClick={() => { onTagSelect(null); setIsOpen(false); }}
                    className="text-[10px] px-2 py-1 rounded-md bg-bg border border-border-subtle text-muted hover:text-brand-light transition-colors"
                  >
                    All Books
                  </button>

                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => {
                        onTagSelect(tag);
                        setIsOpen(false);
                      }}
                      className={`
                        text-[10px] px-2 py-1 rounded-md border transition-all
                        ${selectedTag === tag 
                          ? "bg-brand border-brand text-main" 
                          : "bg-bg border-border-subtle text-muted hover:border-brand/50 hover:text-main"}
                      `}
                    >
                      #{tag}
                    </button>
                  ))}
                </>
              ) : (
                <p className="text-[10px] text-muted italic">No tags created yet...</p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}