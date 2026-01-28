import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

// Get progress entries
export async function GET(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const entries = await sql`
      SELECT * FROM progress_entries 
      WHERE user_id = ${userId} 
      ORDER BY entry_date DESC
    `;

    return Response.json({ entries });
  } catch (error) {
    console.error("Error fetching progress entries:", error);
    return Response.json(
      { error: "Failed to fetch progress entries" },
      { status: 500 },
    );
  }
}

// Create a new progress entry
export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await request.json();
    const { entry_date, weight, chest, waist, hips, arms, thighs, notes } =
      body;

    if (!entry_date) {
      return Response.json(
        { error: "Entry date is required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO progress_entries (
        user_id, entry_date, weight, chest, waist, hips, arms, thighs, notes
      )
      VALUES (
        ${userId}, ${entry_date}, ${weight || null}, ${chest || null}, 
        ${waist || null}, ${hips || null}, ${arms || null}, ${thighs || null}, ${notes || null}
      )
      RETURNING *
    `;

    return Response.json({ entry: result[0] });
  } catch (error) {
    console.error("Error creating progress entry:", error);
    return Response.json(
      { error: "Failed to create progress entry" },
      { status: 500 },
    );
  }
}
