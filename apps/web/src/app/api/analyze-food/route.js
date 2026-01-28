import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { imageUrl } = body;

    if (!imageUrl) {
      return Response.json({ error: "Image URL is required" }, { status: 400 });
    }

    // Convert image URL to base64 for GPT Vision
    const imageResponse = await fetch(imageUrl);
    const imageBuffer = await imageResponse.arrayBuffer();
    const base64Image = Buffer.from(imageBuffer).toString("base64");
    const mimeType = imageResponse.headers.get("content-type") || "image/jpeg";

    // Call GPT Vision to analyze the food
    const visionResponse = await fetch("/integrations/gpt-vision/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Analyze this food image and provide nutritional information in JSON format. Return ONLY valid JSON with no additional text, following this exact structure:
{
  "meal_name": "name of the dish",
  "description": "brief description of the food",
  "calories": estimated_calories_as_number,
  "protein": protein_in_grams_as_number,
  "carbs": carbs_in_grams_as_number,
  "fats": fats_in_grams_as_number
}

Be as accurate as possible with the estimates. If you can't identify the food, make your best guess based on what you see.`,
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:${mimeType};base64,${base64Image}`,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!visionResponse.ok) {
      throw new Error("Failed to analyze image with AI");
    }

    const visionData = await visionResponse.json();
    const analysisText = visionData.choices[0]?.message?.content;

    if (!analysisText) {
      throw new Error("No analysis returned from AI");
    }

    // Parse the JSON response
    let nutritionData;
    try {
      // Try to extract JSON from the response
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        nutritionData = JSON.parse(jsonMatch[0]);
      } else {
        nutritionData = JSON.parse(analysisText);
      }
    } catch (parseError) {
      console.error("Failed to parse AI response:", analysisText);
      // Fallback to default values if parsing fails
      nutritionData = {
        meal_name: "Unknown Meal",
        description: "Could not analyze this food item",
        calories: 300,
        protein: 15,
        carbs: 30,
        fats: 10,
      };
    }

    return Response.json({
      meal_name: nutritionData.meal_name || "Meal",
      description: nutritionData.description || "",
      calories: parseInt(nutritionData.calories) || 0,
      protein: parseFloat(nutritionData.protein) || 0,
      carbs: parseFloat(nutritionData.carbs) || 0,
      fats: parseFloat(nutritionData.fats) || 0,
    });
  } catch (error) {
    console.error("Error analyzing food:", error);
    return Response.json(
      { error: "Failed to analyze food image" },
      { status: 500 },
    );
  }
}
