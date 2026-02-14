import { useBooks } from "../context/BooksContext";

export default function StatsPanel({ books }) {
  const { 
    streak, 
    longestStreak, 
    monthlyGoal, 
    yearlyGoal, 
    setMonthlyGoal, 
    setYearlyGoal 
  } = useBooks();

  const now = new Date();
  // We use startOfmonth to filter books updated/read in the current month
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const startOfYear = new Date(now.getFullYear(), 0, 1).getTime();

  // Stats Calculations
  const totalPagesRead = books.reduce((sum, b) => sum + (b.pagesRead || 0), 0);
  const finishedBooks = books.filter(b => b.totalPages > 0 && b.pagesRead >= b.totalPages);
  
  const booksThisYear = books.filter(b => {
  const isFinished = b.totalPages > 0 && b.pagesRead >= b.totalPages;
  const finishedThisYear = b.updatedAt >= startOfYear;
  return isFinished && finishedThisYear;
}).length;

  // Logic: Only sum pages of books that were touched this month
  const pagesThisMonth = books.reduce((sum, b) => {
    return b.updatedAt && b.updatedAt >= startOfMonth ? sum + (b.pagesRead || 0) : sum;
  }, 0);

  const finishedThisMonth = finishedBooks.filter(b => 
    b.updatedAt && b.updatedAt >= startOfMonth
  ).length;

  

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Total Pages" value={totalPagesRead.toLocaleString()} />
        <StatCard label="Finished" value={finishedBooks.length} />
      </div>

      {/* Main Stats Panel */}
      <div className="border border-border-subtle rounded-2xl bg-surface p-5 flex flex-col gap-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-muted">Insights</h2>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-bg border border-border-subtle shadow-inner">
            <span className="text-brand-light">🔥</span>
            <span className="text-[10px] font-bold text-main">{streak}d Streak</span>
          </div>
        </div>

        {/* List Stats */}
        <div className="space-y-3">
          <StatRow label="Finished this month" value={finishedThisMonth} />
          <StatRow label="Longest streak" value={`${longestStreak} days`} />
        </div>

        <hr className="border-border-subtle" />

        {/* GOALS SECTION */}
        <div className="space-y-6">
          <GoalSection 
            label="Monthly Page Goal"
            current={pagesThisMonth}
            goal={monthlyGoal}
            setter={setMonthlyGoal}
            color="bg-brand"
          />

          <GoalSection 
            label="Yearly Book Goal"
            current={booksThisYear}
            goal={yearlyGoal}
            setter={setYearlyGoal}
            color="bg-brand-light"
          />
        </div>
      </div>
    </div>
  );
}

// Sub-components
function StatCard({ label, value }) {
  return (
    <div className="bg-surface border border-border-subtle p-3 rounded-xl text-center shadow-sm">
      <p className="text-[9px] uppercase tracking-widest text-muted font-bold mb-1">{label}</p>
      <p className="text-lg font-bold text-main">{value}</p>
    </div>
  );
}

function StatRow({ label, value }) {
  return (
    <div className="flex justify-between items-center text-[11px]">
      <span className="text-muted font-medium">{label}</span>
      <span className="font-bold text-main">{value}</span>
    </div>
  );
}

function GoalSection({ label, current, goal, setter, color }) {
  // Use parseFloat and || 1 to avoid Division by Zero errors
  const currentVal = parseFloat(current) || 0;
  const goalVal = parseFloat(goal) || 1; 
  
  const percent = Math.min((currentVal / goalVal) * 100, 100);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-bold uppercase text-muted">{label}</span>
        <span className="text-[11px] font-mono font-bold text-main">
          {Math.round(currentVal)} / {goalVal}
        </span>
      </div>
      
      <div className="h-2 bg-bg rounded-full overflow-hidden border border-border-subtle">
        <div 
          className={`h-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${percent}%` }} // This is the line that makes it move!
        />
      </div>

      <input
        type="number"
        value={goal}
        onChange={(e) => setter(e.target.value)}
        className="w-full bg-bg border border-border-subtle rounded-lg px-2 py-1 text-[10px]"
      />
    </div>
  );
}