import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get today's calories
    const todayMeals = await sql`
      SELECT COALESCE(SUM(calories), 0) as total_calories
      FROM meals
      WHERE user_id = ${userId}
      AND DATE(created_at) = CURRENT_DATE
    `;
    const todayCalories = parseInt(todayMeals[0]?.total_calories) || 0;

    // Get user goals
    const goals = await sql`
      SELECT * FROM user_goals WHERE user_id = ${userId} LIMIT 1
    `;
    const userGoals = goals[0];

    // Get workouts this week
    const workoutsThisWeek = await sql`
      SELECT COUNT(*) as count
      FROM workout_logs
      WHERE user_id = ${userId}
      AND workout_date >= DATE_TRUNC('week', CURRENT_DATE)
      AND completed = true
    `;
    const workoutCount = parseInt(workoutsThisWeek[0]?.count) || 0;

    // Get current weight
    const latestProgress = await sql`
      SELECT weight FROM progress_entries
      WHERE user_id = ${userId}
      AND weight IS NOT NULL
      ORDER BY entry_date DESC
      LIMIT 1
    `;
    const currentWeight = latestProgress[0]?.weight || null;

    // Get current plan name
    let currentPlanName = null;
    if (userGoals?.current_plan_id) {
      const plan = await sql`
        SELECT name FROM workout_plans WHERE id = ${userGoals.current_plan_id} LIMIT 1
      `;
      currentPlanName = plan[0]?.name || null;
    }

    // Get recent meals
    const recentMeals = await sql`
      SELECT * FROM meals
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
      LIMIT 5
    `;

    return Response.json({
      todayCalories,
      targetCalories: userGoals?.target_calories || 2000,
      workoutsThisWeek: workoutCount,
      targetWorkouts: userGoals?.workouts_per_week || 3,
      currentWeight,
      targetWeight: userGoals?.target_weight || null,
      currentPlanName,
      recentMeals,
    });
  } catch (error) {
    console.error("Error fetching dashboard stats:", error);
    return Response.json(
      { error: "Failed to fetch dashboard stats" },
      { status: 500 },
    );
  }
}
