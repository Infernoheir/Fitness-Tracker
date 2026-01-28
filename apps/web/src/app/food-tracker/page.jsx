import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import useUser from "@/utils/useUser";
import useUpload from "@/utils/useUpload";
import { Camera, Loader, Plus, Trash2 } from "lucide-react";

export default function FoodTrackerPage() {
  const { data: user, loading: userLoading } = useUser();
  const [upload, { loading: uploading }] = useUpload();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userLoading && user) {
      fetchMeals();
    }
  }, [user, userLoading]);

  const fetchMeals = async () => {
    try {
      const response = await fetch("/api/meals");
      if (!response.ok) {
        throw new Error("Failed to fetch meals");
      }
      const data = await response.json();
      setMeals(data.meals || []);
    } catch (error) {
      console.error("Error fetching meals:", error);
      setError("Failed to load meals");
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setAnalyzing(true);

    try {
      // Upload image
      const uploadResult = await upload({
        reactNativeAsset: { file, mimeType: file.type, name: file.name },
      });

      if (uploadResult.error) {
        throw new Error(uploadResult.error);
      }

      // Analyze food
      const analyzeResponse = await fetch("/api/analyze-food", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadResult.url }),
      });

      if (!analyzeResponse.ok) {
        throw new Error("Failed to analyze food");
      }

      const analysisData = await analyzeResponse.json();

      // Save meal
      const saveMealResponse = await fetch("/api/meals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image_url: uploadResult.url,
          calories: analysisData.calories,
          protein: analysisData.protein,
          carbs: analysisData.carbs,
          fats: analysisData.fats,
          description: analysisData.description,
          meal_name: analysisData.meal_name,
        }),
      });

      if (!saveMealResponse.ok) {
        throw new Error("Failed to save meal");
      }

      // Refresh meals list
      await fetchMeals();
    } catch (error) {
      console.error("Error processing food image:", error);
      setError(error.message || "Failed to process image");
    } finally {
      setAnalyzing(false);
    }
  };

  const deleteMeal = async (mealId) => {
    if (!confirm("Are you sure you want to delete this meal?")) return;

    try {
      const response = await fetch(`/api/meals?id=${mealId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete meal");
      }

      await fetchMeals();
    } catch (error) {
      console.error("Error deleting meal:", error);
      setError("Failed to delete meal");
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-600">Loading...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/account/signin?callbackUrl=/food-tracker";
    }
    return null;
  }

  const todayMeals = meals.filter((meal) => {
    const mealDate = new Date(meal.created_at);
    const today = new Date();
    return mealDate.toDateString() === today.toDateString();
  });

  const todayCalories = todayMeals.reduce(
    (sum, meal) => sum + (meal.calories || 0),
    0,
  );
  const todayProtein = todayMeals.reduce(
    (sum, meal) => sum + (parseFloat(meal.protein) || 0),
    0,
  );
  const todayCarbs = todayMeals.reduce(
    (sum, meal) => sum + (parseFloat(meal.carbs) || 0),
    0,
  );
  const todayFats = todayMeals.reduce(
    (sum, meal) => sum + (parseFloat(meal.fats) || 0),
    0,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Food Tracker</h1>
          <p className="mt-2 text-gray-600">
            Snap a photo of your meal for instant nutrition analysis
          </p>
        </div>

        {/* Today's Summary */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-sm font-medium text-gray-600">Calories</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {todayCalories}
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-sm font-medium text-gray-600">Protein</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {todayProtein.toFixed(1)}g
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-sm font-medium text-gray-600">Carbs</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {todayCarbs.toFixed(1)}g
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <div className="text-sm font-medium text-gray-600">Fats</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">
              {todayFats.toFixed(1)}g
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="mb-8">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-white p-12 hover:border-[#10B981] transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={analyzing || uploading}
            />
            {analyzing || uploading ? (
              <>
                <Loader className="h-12 w-12 text-[#10B981] animate-spin" />
                <p className="mt-4 text-sm font-medium text-gray-900">
                  {uploading ? "Uploading image..." : "Analyzing your meal..."}
                </p>
              </>
            ) : (
              <>
                <Camera className="h-12 w-12 text-gray-400" />
                <p className="mt-4 text-sm font-medium text-gray-900">
                  Click to upload a food photo
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  PNG, JPG up to 10MB
                </p>
              </>
            )}
          </label>
        </div>

        {error && (
          <div className="mb-8 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Meals List */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Today's Meals
          </h2>
          {todayMeals.length === 0 ? (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm border border-gray-100">
              <Camera className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-4 text-gray-600">No meals logged today</p>
              <p className="mt-1 text-sm text-gray-500">
                Upload a photo to get started
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {todayMeals.map((meal) => (
                <div
                  key={meal.id}
                  className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex gap-4">
                    {meal.image_url && (
                      <img
                        src={meal.image_url}
                        alt={meal.meal_name || "Meal"}
                        className="h-24 w-24 rounded-lg object-cover flex-shrink-0"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">
                            {meal.meal_name || "Meal"}
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            {meal.description}
                          </p>
                        </div>
                        <button
                          onClick={() => deleteMeal(meal.id)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-4 flex gap-6 text-sm">
                        <div>
                          <span className="font-medium text-gray-900">
                            {meal.calories}
                          </span>
                          <span className="text-gray-600"> cal</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">
                            {meal.protein}g
                          </span>
                          <span className="text-gray-600"> protein</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">
                            {meal.carbs}g
                          </span>
                          <span className="text-gray-600"> carbs</span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">
                            {meal.fats}g
                          </span>
                          <span className="text-gray-600"> fats</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
