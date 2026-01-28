import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const gender = searchParams.get("gender");
    const level = searchParams.get("level");
    const bodyType = searchParams.get("bodyType");

    let query = "SELECT * FROM workout_plans WHERE 1=1";
    const values = [];
    let paramCount = 0;

    if (gender && gender !== "all") {
      paramCount++;
      query += ` AND (gender = $${paramCount} OR gender = 'unisex')`;
      values.push(gender);
    }

    if (level && level !== "all") {
      paramCount++;
      query += ` AND level = $${paramCount}`;
      values.push(level);
    }

    if (bodyType && bodyType !== "all") {
      paramCount++;
      query += ` AND (body_type = $${paramCount} OR body_type = 'all')`;
      values.push(bodyType);
    }

    query += " ORDER BY level, name";

    const plans = await sql(query, values);

    return Response.json({ plans });
  } catch (error) {
    console.error("Error fetching workout plans:", error);
    return Response.json(
      { error: "Failed to fetch workout plans" },
      { status: 500 },
    );
  }
}
