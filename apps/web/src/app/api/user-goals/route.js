import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get user goals
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const goals = await sql`
      SELECT * FROM user_goals 
      WHERE user_id = ${userId} 
      LIMIT 1
    `;

    return Response.json({ goals: goals[0] || null });
  } catch (error) {
    console.error("Error fetching user goals:", error);
    return Response.json(
      { error: "Failed to fetch user goals" },
      { status: 500 },
    );
  }
}

// Create or update user goals
export async function PUT(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const {
      target_calories,
      target_protein,
      target_carbs,
      target_fats,
      target_weight,
      workouts_per_week,
      current_plan_id,
    } = body;

    // Check if goals exist
    const existing = await sql`
      SELECT id FROM user_goals WHERE user_id = ${userId} LIMIT 1
    `;

    let result;
    if (existing.length > 0) {
      // Update existing goals
      const setClauses = [];
      const values = [];
      let paramCount = 0;

      if (target_calories !== undefined) {
        paramCount++;
        setClauses.push(`target_calories = $${paramCount}`);
        values.push(target_calories);
      }
      if (target_protein !== undefined) {
        paramCount++;
        setClauses.push(`target_protein = $${paramCount}`);
        values.push(target_protein);
      }
      if (target_carbs !== undefined) {
        paramCount++;
        setClauses.push(`target_carbs = $${paramCount}`);
        values.push(target_carbs);
      }
      if (target_fats !== undefined) {
        paramCount++;
        setClauses.push(`target_fats = $${paramCount}`);
        values.push(target_fats);
      }
      if (target_weight !== undefined) {
        paramCount++;
        setClauses.push(`target_weight = $${paramCount}`);
        values.push(target_weight);
      }
      if (workouts_per_week !== undefined) {
        paramCount++;
        setClauses.push(`workouts_per_week = $${paramCount}`);
        values.push(workouts_per_week);
      }
      if (current_plan_id !== undefined) {
        paramCount++;
        setClauses.push(`current_plan_id = $${paramCount}`);
        values.push(current_plan_id);
      }

      paramCount++;
      setClauses.push(`updated_at = NOW()`);

      paramCount++;
      const query = `UPDATE user_goals SET ${setClauses.join(", ")} WHERE user_id = $${paramCount} RETURNING *`;
      values.push(userId);

      result = await sql(query, values);
    } else {
      // Create new goals
      result = await sql`
        INSERT INTO user_goals (
          user_id, target_calories, target_protein, target_carbs, target_fats, 
          target_weight, workouts_per_week, current_plan_id
        )
        VALUES (
          ${userId}, ${target_calories || null}, ${target_protein || null}, 
          ${target_carbs || null}, ${target_fats || null}, ${target_weight || null}, 
          ${workouts_per_week || null}, ${current_plan_id || null}
        )
        RETURNING *
      `;
    }

    return Response.json({ goals: result[0] });
  } catch (error) {
    console.error("Error updating user goals:", error);
    return Response.json(
      { error: "Failed to update user goals" },
      { status: 500 },
    );
  }
}
