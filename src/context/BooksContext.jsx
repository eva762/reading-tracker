import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { v4 as uuid } from "uuid";

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [data, setData] = useLocalStorage("booksData", {
    books: [],
    streak: 0,
    longestStreak: 0,
    lastReadDate: null,
    monthlyGoal: 500,
    yearlyGoal: 12,
  });

  // Helper to ensure goals are treated as Numbers
  function setMonthlyGoal(pages) {
    setData((prev) => ({ ...prev, monthlyGoal: Number(pages) }));
  }

  function setYearlyGoal(booksCount) {
    setData((prev) => ({ ...prev, yearlyGoal: Number(booksCount) }));
  }

  function addBook(book) {
    setData((prev) => ({
      ...prev,
      books: [
        ...prev.books,
        {
          id: uuid(),
          createdAt: Date.now(),
          updatedAt: Date.now(),
          pagesRead: 0,
          rating: 0,
          notes: "",
          quotes: [],
          tags: [],
          ...book,
        },
      ],
    }));
  }

  function updateBook(id, updates) {
    setData((prev) => {
      const updatedBooks = prev.books.map((b) =>
        b.id === id ? { ...b, ...updates, updatedAt: Date.now() } : b
      );

      let { streak, longestStreak, lastReadDate } = prev;

      // Streak Logic
      if (updates.pagesRead !== undefined) {
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (lastReadDate !== today) {
          if (lastReadDate === yesterday) {
            streak += 1;
          } else {
            streak = 1;
          }
          longestStreak = Math.max(longestStreak, streak);
          lastReadDate = today;
        }
      }

      return {
        ...prev,
        books: updatedBooks,
        streak,
        longestStreak,
        lastReadDate,
      };
    });
  }

  function deleteBook(id) {
    setData((prev) => ({
      ...prev,
      books: prev.books.filter((b) => b.id !== id),
    }));
  }

  // Tag & Quote Helpers
  function addQuote(bookId, text) {
    updateBook(bookId, { 
      quotes: [...(data.books.find(b => b.id === bookId)?.quotes || []), { id: uuid(), text }] 
    });
  }

  function addTag(bookId, tag) {
    const book = data.books.find(b => b.id === bookId);
    if (!book) return;
    updateBook(bookId, { 
      tags: [...new Set([...(book.tags || []), tag.toLowerCase().trim()])] 
    });
  }

  function removeTag(bookId, tag) {
    const book = data.books.find(b => b.id === bookId);
    if (!book) return;
    updateBook(bookId, { 
      tags: book.tags.filter((t) => t !== tag) 
    });
  }

  return (
    <BooksContext.Provider
      value={{
        books: data.books,
        streak: data.streak,
        longestStreak: data.longestStreak,
        monthlyGoal: data.monthlyGoal,
        yearlyGoal: data.yearlyGoal,
        setMonthlyGoal,
        setYearlyGoal,
        addBook,
        updateBook,
        deleteBook,
        addQuote,
        addTag,
        removeTag,
      }}
    >
      {children}
    </BooksContext.Provider>
  );
}

export const useBooks = () => useContext(BooksContext);