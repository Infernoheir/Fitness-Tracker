import { Activity, Camera, TrendingUp, Dumbbell } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <header className="border-b border-green-100 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-[#10B981]" />
              <h1 className="text-2xl font-bold text-gray-900">FitTrack Pro</h1>
            </div>
            <div className="flex gap-3">
              <a
                href="/account/signin"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Sign In
              </a>
              <a
                href="/account/signup"
                className="rounded-lg bg-[#10B981] px-4 py-2 text-sm font-medium text-white hover:bg-[#059669] transition-colors"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 sm:text-6xl">
            Your Complete Fitness
            <span className="block text-[#10B981]">Tracking Solution</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            Track your meals with AI-powered food analysis, follow personalized
            workout plans, and monitor your progress—all in one place.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              href="/account/signup"
              className="rounded-lg bg-[#10B981] px-8 py-4 text-lg font-medium text-white hover:bg-[#059669] transition-colors shadow-lg"
            >
              Start Free Today
            </a>
            <a
              href="/dashboard"
              className="rounded-lg border-2 border-gray-300 bg-white px-8 py-4 text-lg font-medium text-gray-700 hover:border-gray-400 transition-colors"
            >
              View Demo
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Feature 1 */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-flex rounded-lg bg-green-100 p-3">
              <Camera className="h-6 w-6 text-[#10B981]" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">
              AI Food Analysis
            </h3>
            <p className="text-gray-600">
              Simply snap a photo of your meal and get instant calorie and
              nutrition breakdown powered by advanced AI.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-flex rounded-lg bg-green-100 p-3">
              <Dumbbell className="h-6 w-6 text-[#10B981]" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">
              Personalized Plans
            </h3>
            <p className="text-gray-600">
              Get workout plans tailored to your gender, body type, and fitness
              level—from beginner to advanced.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl bg-white p-8 shadow-lg">
            <div className="mb-4 inline-flex rounded-lg bg-green-100 p-3">
              <TrendingUp className="h-6 w-6 text-[#10B981]" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900">
              Track Progress
            </h3>
            <p className="text-gray-600">
              Monitor your weight, measurements, and workout completion with
              beautiful charts and insights.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#10B981] to-[#059669] p-12 text-center shadow-2xl">
          <h2 className="text-4xl font-bold text-white">
            Ready to Transform Your Fitness?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-xl text-green-50">
            Join thousands of users who are achieving their fitness goals with
            FitTrack Pro.
          </p>
          <a
            href="/account/signup"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-4 text-lg font-medium text-[#10B981] hover:bg-gray-50 transition-colors shadow-lg"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-green-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">
            © 2026 FitTrack Pro. Your journey to better health starts here.
          </p>
        </div>
      </footer>
    </div>
  );
}
