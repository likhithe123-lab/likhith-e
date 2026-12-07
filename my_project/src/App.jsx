import StatCard from "./components/Statcard";
import Badge from "./components/Badge";
import Button from "./components/Button";
import EmptyState from "./components/Emptystate";
import { useExpenses } from "./context/ExpenseContext";
import { Route, Routes } from "react-router";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import NotFoundPage from "./pages/NotFoundPage";
import { lazy, Suspense } from "react";
const AnalyticsPage = lazy(() => import("./pages/AnalyticsPage"));
function App() {
  const { totalSpent, remaining, expenses } = useExpenses();
  return (
    <>
    <div className="min-h-screen bg-gray-50">
<Navbar />
<main className="max-w-5xl mx-auto px-4 py-6">
<Suspense
fallback={
<p className="text-center text-gray-500 py-10">Loading page...</p>
}
>
<Routes>
<Route path="/" element={<DashboardPage />} />
<Route path="/analytics" element={<AnalyticsPage />} />
<Route path="*" element={<NotFoundPage />} />
</Routes>
</Suspense>
</main>
</div>
      <div className="min-h-screen bg-gray-50 p-6 space-y-4 max-w-3xl mx-auto">
        <h1 className="text-xl font-bold">
          Context Test ({expenses.length} items)
        </h1>{" "}
        <div className="grid grid-cols-2 gap-4">
          <StatCard
            title="Total Spent"
            value={`₹${totalSpent}`}
            color="text-indigo-600"
          />
          <StatCard
            title="Remaining"
            value={`₹${remaining}`}
            color="text-emerald-600"
          />
        </div>
        <div className="flex gap-2">
          <Badge label="Food" />
          <Badge label="Travel" />
          <Badge label="Books" />
          <Badge label="Other" />
        </div>
        <div className="flex gap-2">
          <Button onClick={() => alert("Saved!")}>Save</Button>
          <Button variant="danger">Delete</Button>
          <Button variant="secondary">Cancel</Button>
        </div>
        <div className="max-w-xl mx-auto p-6">
          <EmptyState
            title="No expenses yet"
            message="Add one above to get started."
          />
        </div>
      </div>
    </>
  );
}
export default App;
