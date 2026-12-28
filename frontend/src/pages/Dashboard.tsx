import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Plus,
  Receipt,
  Tags,
  Wallet,
} from "lucide-react";
import DashboardLayout from "../layouts/DashboardLayout";
import LoadingSpinner from "../components/LoadingSpinner";
import dashboardService from "../services/dashboardService";
import expenseService from "../services/expenseService";
import type { Dashboard as Summary } from "../types/Dashboard";
import type { Expense } from "../types/Expense";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
export default function Dashboard() {
  const [summary, setSummary] = useState<Summary | null>();
  const [recent, setRecent] = useState<Expense[] | null>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    dashboardService
      .getDashboard()
      .then((data) => {
        if (!active) return;
        setSummary(data);
        if (data.recentExpenses) {
          setRecent(data.recentExpenses);
        } else {
          // Older API versions return totals only during a rolling deploy.
          expenseService
            .search({ page: 0, size: 5, sortBy: "expenseDate", direction: "desc" })
            .then((result) => {
              if (active) setRecent(result.content);
            })
            .catch(() => {
              if (active) setRecent(null);
            });
        }
      })
      .catch(() => {
        if (active) setSummary(null);
      });
    return () => {
      active = false;
    };
  }, [attempt]);
  return (
    <DashboardLayout>
      <section className="heading">
        <div>
          <h1>Overview</h1>
          <p>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <Link className="primary" to="/expenses" state={{ add: true }}>
          <Plus size={18} />
          Add expense
        </Link>
      </section>
      {summary === undefined ? (
        <LoadingSpinner />
      ) : !summary ? (
        <div className="panel">
          Couldn’t load your overview.{" "}
          <button
            className="secondary"
            onClick={() => {
              setSummary(undefined);
              retry(attempt + 1);
            }}
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          <section className="stats">
            <div className="total">
              <span>
                <Wallet />
                Total expenses
              </span>
              <strong>{money.format(summary.totalExpense)}</strong>
            </div>
            <div>
              <span>
                <CalendarDays />
                This month
              </span>
              <strong>{money.format(summary.monthlyExpense)}</strong>
            </div>
            <Link to="/expenses">
              <span>
                <Receipt />
                Transactions
              </span>
              <strong>{summary.totalTransactions}</strong>
            </Link>
            <Link to="/categories">
              <span>
                <Tags />
                Categories
              </span>
              <strong>{summary.totalCategories}</strong>
            </Link>
          </section>
          <section className="panel recent">
            <div className="heading">
              <h2>Recent expenses</h2>
              <Link to="/expenses">
                View all <ArrowRight size={16} />
              </Link>
            </div>
            {recent === undefined ? (
              <LoadingSpinner />
            ) : !recent ? (
              <p>Recent expenses are unavailable.</p>
            ) : recent.length === 0 ? (
              <p className="text-center py-12">
                Your latest expenses will appear here.
              </p>
            ) : (
              recent.map((item) => (
                <div className="expense" key={item.id}>
                  <Receipt />
                  <div>
                    <b>{item.title}</b>
                    <p>{item.category}</p>
                  </div>
                  <time>
                    {new Date(
                      item.expenseDate + "T00:00:00",
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </time>
                  <b>{money.format(item.amount)}</b>
                </div>
              ))
            )}
          </section>
        </>
      )}
    </DashboardLayout>
  );
}
