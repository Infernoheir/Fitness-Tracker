import {
  Activity,
  LayoutDashboard,
  Camera,
  Dumbbell,
  TrendingUp,
  LogOut,
} from "lucide-react";
import useUser from "@/utils/useUser";

export default function Navigation() {
  const { data: user } = useUser();

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/dashboard" className="flex items-center gap-2">
              <Activity className="h-7 w-7 text-[#10B981]" />
              <span className="text-xl font-bold text-gray-900">
                FitTrack Pro
              </span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              <a
                href="/dashboard"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </a>
              <a
                href="/food-tracker"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Camera className="h-4 w-4" />
                Food Tracker
              </a>
              <a
                href="/workout-plans"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <Dumbbell className="h-4 w-4" />
                Workouts
              </a>
              <a
                href="/progress"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                <TrendingUp className="h-4 w-4" />
                Progress
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:block text-sm text-gray-700">
                {user.name || user.email}
              </div>
            )}
            <a
              href="/account/logout"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
