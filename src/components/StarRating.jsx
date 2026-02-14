import { useState } from "react";

export default function StarRating({ value, onChange, max = 5, size = "md" }) {
  const [hover, setHover] = useState(0);

  // Size mapping for better flexibility in different components
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-5 h-5",
    lg: "w-7 h-7"
  };

  return (
    <div className="flex gap-1 group/rating">
      {Array.from({ length: max }).map((_, i) => {
        const index = i + 1;
        // Logic: if hovering, show hover state; otherwise show saved value
        const active = (hover || value) >= index;
        
        return (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange(index)}
            className={`
              transition-all duration-200 
              ${active ? "scale-110" : "scale-100 hover:scale-110"}
              active:scale-90
            `}
          >
            <svg
              className={`${sizeClasses[size] || sizeClasses.md} transition-colors`}
              viewBox="0 0 24 24"
              fill={active ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              // Use brand colors from your Tailwind theme
              style={{ 
                color: active ? "var(--maroon-light)" : "var(--border)" 
              }}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}