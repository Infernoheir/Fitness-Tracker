import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import useUser from "@/utils/useUser";
import { Dumbbell, Filter, Check } from "lucide-react";

export default function WorkoutPlansPage() {
  const { data: user, loading: userLoading } = useUser();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [filters, setFilters] = useState({
    gender: "all",
    level: "all",
    bodyType: "all",
  });

  useEffect(() => {
    if (!userLoading && user) {
      fetchPlans();
    }
  }, [user, userLoading]);

  const fetchPlans = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.gender !== "all") params.append("gender", filters.gender);
      if (filters.level !== "all") params.append("level", filters.level);
      if (filters.bodyType !== "all")
        params.append("bodyType", filters.bodyType);

      const response = await fetch(`/api/workout-plans?${params.toString()}`);
      if (!response.ok) {
        throw new Error("Failed to fetch workout plans");
      }
      const data = await response.json();
      setPlans(data.plans || []);
    } catch (error) {
      console.error("Error fetching workout plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const selectPlan = async (planId) => {
    try {
      const response = await fetch("/api/user-goals", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ current_plan_id: planId }),
      });

      if (!response.ok) {
        throw new Error("Failed to select plan");
      }

      setSelectedPlan(planId);
      alert("Workout plan selected! You can now track your workouts.");
    } catch (error) {
      console.error("Error selecting plan:", error);
      alert("Failed to select plan");
    }
  };

  useEffect(() => {
    if (
      filters.gender !== "all" ||
      filters.level !== "all" ||
      filters.bodyType !== "all"
    ) {
      fetchPlans();
    }
  }, [filters]);

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-600">Loading workout plans...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/account/signin?callbackUrl=/workout-plans";
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Workout Plans</h1>
          <p className="mt-2 text-gray-600">
            Choose a plan tailored to your goals and fitness level
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-gray-600" />
            <h2 className="font-semibold text-gray-900">Filter Plans</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender
              </label>
              <select
                value={filters.gender}
                onChange={(e) =>
                  setFilters({ ...filters, gender: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
              >
                <option value="all">All</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Level
              </label>
              <select
                value={filters.level}
                onChange={(e) =>
                  setFilters({ ...filters, level: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Body Type
              </label>
              <select
                value={filters.bodyType}
                onChange={(e) =>
                  setFilters({ ...filters, bodyType: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
              >
                <option value="all">All Types</option>
                <option value="ectomorph">Ectomorph (Lean)</option>
                <option value="mesomorph">Mesomorph (Athletic)</option>
                <option value="endomorph">Endomorph (Stocky)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:border-[#10B981] transition-colors"
            >
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-bold text-gray-900">
                    {plan.name}
                  </h3>
                  <div className="flex gap-1">
                    <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 capitalize">
                      {plan.level}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{plan.description}</p>
              </div>

              <div className="mb-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium text-gray-900">
                    {plan.duration_weeks} weeks
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Frequency:</span>
                  <span className="font-medium text-gray-900">
                    {plan.workouts_per_week}x per week
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gender:</span>
                  <span className="font-medium text-gray-900 capitalize">
                    {plan.gender}
                  </span>
                </div>
              </div>

              {/* Exercises Preview */}
              <div className="mb-4">
                <div className="text-sm font-medium text-gray-700 mb-2">
                  Sample Exercises:
                </div>
                <div className="space-y-1">
                  {plan.exercises.slice(0, 3).map((exercise, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <Dumbbell className="h-3 w-3 text-[#10B981]" />
                      <span>{exercise.name}</span>
                    </div>
                  ))}
                  {plan.exercises.length > 3 && (
                    <div className="text-xs text-gray-500">
                      +{plan.exercises.length - 3} more exercises
                    </div>
                  )}
                </div>
              </div>

              <button
                onClick={() => selectPlan(plan.id)}
                className={`w-full rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  selectedPlan === plan.id
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-[#10B981] text-white hover:bg-[#059669]"
                }`}
              >
                {selectedPlan === plan.id ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check className="h-4 w-4" />
                    Selected
                  </span>
                ) : (
                  "Select This Plan"
                )}
              </button>
            </div>
          ))}
        </div>

        {plans.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center shadow-sm border border-gray-100">
            <Dumbbell className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-gray-600">No plans match your filters</p>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your filter settings
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
