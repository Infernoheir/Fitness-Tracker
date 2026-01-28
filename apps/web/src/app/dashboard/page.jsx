import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import useUser from "@/utils/useUser";
import {
  Camera,
  Dumbbell,
  TrendingUp,
  Target,
  Flame,
  Activity,
} from "lucide-react";

export default function DashboardPage() {
  const { data: user, loading: userLoading } = useUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userLoading && user) {
      fetchDashboardStats();
    }
  }, [user, userLoading]);

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/dashboard-stats");
      if (!response.ok) {
        throw new Error("Failed to fetch dashboard stats");
      }
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
    } finally {
      setLoading(false);
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-600">Loading your dashboard...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/account/signin?callbackUrl=/dashboard";
    }
    return null;
  }

  const todayCalories = stats?.todayCalories || 0;
  const targetCalories = stats?.targetCalories || 2000;
  const calorieProgress = Math.min((todayCalories / targetCalories) * 100, 100);

  const workoutsThisWeek = stats?.workoutsThisWeek || 0;
  const targetWorkouts = stats?.targetWorkouts || 3;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back{user.name ? `, ${user.name}` : ""}!
          </h1>
          <p className="mt-2 text-gray-600">
            Here's your fitness overview for today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Today's Calories */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="rounded-lg bg-orange-100 p-2">
                <Flame className="h-5 w-5 text-orange-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">Today</span>
            </div>
            <div className="mb-2">
              <div className="text-2xl font-bold text-gray-900">
                {todayCalories}
              </div>
              <div className="text-sm text-gray-600">
                of {targetCalories} cal
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-orange-500 transition-all"
                style={{ width: `${calorieProgress}%` }}
              />
            </div>
          </div>

          {/* Workouts This Week */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="rounded-lg bg-blue-100 p-2">
                <Dumbbell className="h-5 w-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">
                This Week
              </span>
            </div>
            <div className="mb-2">
              <div className="text-2xl font-bold text-gray-900">
                {workoutsThisWeek}
              </div>
              <div className="text-sm text-gray-600">
                of {targetWorkouts} workouts
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-gray-100">
              <div
                className="h-2 rounded-full bg-blue-500 transition-all"
                style={{
                  width: `${Math.min((workoutsThisWeek / targetWorkouts) * 100, 100)}%`,
                }}
              />
            </div>
          </div>

          {/* Current Weight */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="rounded-lg bg-purple-100 p-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">Weight</span>
            </div>
            <div className="mb-2">
              <div className="text-2xl font-bold text-gray-900">
                {stats?.currentWeight ? `${stats.currentWeight} lbs` : "--"}
              </div>
              <div className="text-sm text-gray-600">
                {stats?.targetWeight
                  ? `Target: ${stats.targetWeight} lbs`
                  : "Set your goal"}
              </div>
            </div>
          </div>

          {/* Active Plan */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="rounded-lg bg-green-100 p-2">
                <Target className="h-5 w-5 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-600">Plan</span>
            </div>
            <div className="mb-2">
              <div className="text-sm font-bold text-gray-900 line-clamp-2">
                {stats?.currentPlanName || "No active plan"}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {stats?.currentPlanName ? "In progress" : "Choose a plan"}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Quick Actions
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <a
              href="/food-tracker"
              className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:border-[#10B981] transition-colors group"
            >
              <div className="rounded-lg bg-green-100 p-3 group-hover:bg-[#10B981] transition-colors">
                <Camera className="h-6 w-6 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Log a Meal</div>
                <div className="text-sm text-gray-600">
                  Snap a photo to track
                </div>
              </div>
            </a>

            <a
              href="/workout-plans"
              className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:border-[#10B981] transition-colors group"
            >
              <div className="rounded-lg bg-green-100 p-3 group-hover:bg-[#10B981] transition-colors">
                <Dumbbell className="h-6 w-6 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">Browse Plans</div>
                <div className="text-sm text-gray-600">Find your workout</div>
              </div>
            </a>

            <a
              href="/progress"
              className="flex items-center gap-4 rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:border-[#10B981] transition-colors group"
            >
              <div className="rounded-lg bg-green-100 p-3 group-hover:bg-[#10B981] transition-colors">
                <Activity className="h-6 w-6 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  Track Progress
                </div>
                <div className="text-sm text-gray-600">Log measurements</div>
              </div>
            </a>
          </div>
        </div>

        {/* Recent Meals */}
        {stats?.recentMeals && stats.recentMeals.length > 0 && (
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Recent Meals
            </h2>
            <div className="rounded-xl bg-white shadow-sm border border-gray-100 overflow-hidden">
              {stats.recentMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="border-b border-gray-100 last:border-0 p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {meal.image_url && (
                        <img
                          src={meal.image_url}
                          alt={meal.meal_name || "Meal"}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                      )}
                      <div>
                        <div className="font-medium text-gray-900">
                          {meal.meal_name || "Meal"}
                        </div>
                        <div className="text-sm text-gray-600">
                          {meal.description}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">
                        {meal.calories} cal
                      </div>
                      <div className="text-xs text-gray-600">
                        P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fats}g
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
