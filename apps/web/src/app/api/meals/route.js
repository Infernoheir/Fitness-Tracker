import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get all meals for the current user
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const meals = await sql`
      SELECT * FROM meals 
      WHERE user_id = ${userId} 
      ORDER BY created_at DESC
    `;

    return Response.json({ meals });
  } catch (error) {
    console.error("Error fetching meals:", error);
    return Response.json({ error: "Failed to fetch meals" }, { status: 500 });
  }
}

// Create a new meal
export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const {
      image_url,
      calories,
      protein,
      carbs,
      fats,
      description,
      meal_name,
    } = body;

    const result = await sql`
      INSERT INTO meals (user_id, image_url, calories, protein, carbs, fats, description, meal_name)
      VALUES (${userId}, ${image_url}, ${calories}, ${protein}, ${carbs}, ${fats}, ${description}, ${meal_name})
      RETURNING *
    `;

    return Response.json({ meal: result[0] });
  } catch (error) {
    console.error("Error creating meal:", error);
    return Response.json({ error: "Failed to create meal" }, { status: 500 });
  }
}

// Delete a meal
export async function DELETE(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const { searchParams } = new URL(request.url);
    const mealId = searchParams.get("id");

    if (!mealId) {
      return Response.json({ error: "Meal ID is required" }, { status: 400 });
    }

    await sql`
      DELETE FROM meals 
      WHERE id = ${mealId} AND user_id = ${userId}
    `;

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error deleting meal:", error);
    return Response.json({ error: "Failed to delete meal" }, { status: 500 });
  }
}
