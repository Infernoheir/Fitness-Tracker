import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import useUser from "@/utils/useUser";
import { TrendingUp, Plus, Calendar } from "lucide-react";

export default function ProgressPage() {
  const { data: user, loading: userLoading } = useUser();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    entry_date: new Date().toISOString().split("T")[0],
    weight: "",
    chest: "",
    waist: "",
    hips: "",
    arms: "",
    thighs: "",
    notes: "",
  });

  useEffect(() => {
    if (!userLoading && user) {
      fetchProgress();
    }
  }, [user, userLoading]);

  const fetchProgress = async () => {
    try {
      const response = await fetch("/api/progress");
      if (!response.ok) {
        throw new Error("Failed to fetch progress");
      }
      const data = await response.json();
      setEntries(data.entries || []);
    } catch (error) {
      console.error("Error fetching progress:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to save progress");
      }

      await fetchProgress();
      setShowForm(false);
      setFormData({
        entry_date: new Date().toISOString().split("T")[0],
        weight: "",
        chest: "",
        waist: "",
        hips: "",
        arms: "",
        thighs: "",
        notes: "",
      });
    } catch (error) {
      console.error("Error saving progress:", error);
      alert("Failed to save progress");
    }
  };

  if (userLoading || loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-600">Loading progress...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    if (typeof window !== "undefined") {
      window.location.href = "/account/signin?callbackUrl=/progress";
    }
    return null;
  }

  const latestEntry = entries[0];
  const previousEntry = entries[1];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Progress Tracking
            </h1>
            <p className="mt-2 text-gray-600">
              Monitor your body measurements and weight over time
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 rounded-lg bg-[#10B981] px-4 py-2 text-sm font-medium text-white hover:bg-[#059669] transition-colors"
          >
            <Plus className="h-4 w-4" />
            Log Progress
          </button>
        </div>

        {/* Add Entry Form */}
        {showForm && (
          <div className="mb-8 rounded-xl bg-white p-6 shadow-sm border border-gray-100">
            <h2 className="mb-4 text-lg font-bold text-gray-900">
              New Progress Entry
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.entry_date}
                    onChange={(e) =>
                      setFormData({ ...formData, entry_date: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (lbs)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="150.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Chest (inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.chest}
                    onChange={(e) =>
                      setFormData({ ...formData, chest: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="38.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Waist (inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.waist}
                    onChange={(e) =>
                      setFormData({ ...formData, waist: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="32.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hips (inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.hips}
                    onChange={(e) =>
                      setFormData({ ...formData, hips: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="36.0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Arms (inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.arms}
                    onChange={(e) =>
                      setFormData({ ...formData, arms: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="14.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thighs (inches)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.thighs}
                    onChange={(e) =>
                      setFormData({ ...formData, thighs: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                    placeholder="22.0"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981] outline-none"
                  rows="3"
                  placeholder="How are you feeling? Any observations?"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-[#10B981] px-6 py-2 text-sm font-medium text-white hover:bg-[#059669] transition-colors"
                >
                  Save Entry
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Current Stats */}
        {latestEntry && (
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Current Measurements
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {latestEntry.weight && (
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <div className="text-sm font-medium text-gray-600">
                    Weight
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-3xl font-bold text-gray-900">
                      {latestEntry.weight}
                    </div>
                    <div className="text-sm text-gray-600">lbs</div>
                  </div>
                  {previousEntry?.weight && (
                    <div
                      className={`mt-2 text-sm ${parseFloat(latestEntry.weight) < parseFloat(previousEntry.weight) ? "text-green-600" : "text-red-600"}`}
                    >
                      {parseFloat(latestEntry.weight) <
                      parseFloat(previousEntry.weight)
                        ? "↓"
                        : "↑"}{" "}
                      {Math.abs(
                        parseFloat(latestEntry.weight) -
                          parseFloat(previousEntry.weight),
                      ).toFixed(1)}{" "}
                      lbs
                    </div>
                  )}
                </div>
              )}
              {latestEntry.chest && (
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <div className="text-sm font-medium text-gray-600">Chest</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-3xl font-bold text-gray-900">
                      {latestEntry.chest}
                    </div>
                    <div className="text-sm text-gray-600">in</div>
                  </div>
                </div>
              )}
              {latestEntry.waist && (
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <div className="text-sm font-medium text-gray-600">Waist</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-3xl font-bold text-gray-900">
                      {latestEntry.waist}
                    </div>
                    <div className="text-sm text-gray-600">in</div>
                  </div>
                </div>
              )}
              {latestEntry.hips && (
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100">
                  <div className="text-sm font-medium text-gray-600">Hips</div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <div className="text-3xl font-bold text-gray-900">
                      {latestEntry.hips}
                    </div>
                    <div className="text-sm text-gray-600">in</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Progress History */}
        <div>
          <h2 className="mb-4 text-xl font-bold text-gray-900">
            Progress History
          </h2>
          {entries.length === 0 ? (
            <div className="rounded-xl bg-white p-12 text-center shadow-sm border border-gray-100">
              <TrendingUp className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-4 text-gray-600">No progress entries yet</p>
              <p className="mt-1 text-sm text-gray-500">
                Click "Log Progress" to add your first entry
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map((entry) => (
                <div
                  key={entry.id}
                  className="rounded-xl bg-white p-6 shadow-sm border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span className="font-semibold text-gray-900">
                        {new Date(entry.entry_date).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6 text-sm">
                    {entry.weight && (
                      <div>
                        <div className="text-gray-600">Weight</div>
                        <div className="font-semibold text-gray-900">
                          {entry.weight} lbs
                        </div>
                      </div>
                    )}
                    {entry.chest && (
                      <div>
                        <div className="text-gray-600">Chest</div>
                        <div className="font-semibold text-gray-900">
                          {entry.chest} in
                        </div>
                      </div>
                    )}
                    {entry.waist && (
                      <div>
                        <div className="text-gray-600">Waist</div>
                        <div className="font-semibold text-gray-900">
                          {entry.waist} in
                        </div>
                      </div>
                    )}
                    {entry.hips && (
                      <div>
                        <div className="text-gray-600">Hips</div>
                        <div className="font-semibold text-gray-900">
                          {entry.hips} in
                        </div>
                      </div>
                    )}
                    {entry.arms && (
                      <div>
                        <div className="text-gray-600">Arms</div>
                        <div className="font-semibold text-gray-900">
                          {entry.arms} in
                        </div>
                      </div>
                    )}
                    {entry.thighs && (
                      <div>
                        <div className="text-gray-600">Thighs</div>
                        <div className="font-semibold text-gray-900">
                          {entry.thighs} in
                        </div>
                      </div>
                    )}
                  </div>
                  {entry.notes && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="text-sm text-gray-600">{entry.notes}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
