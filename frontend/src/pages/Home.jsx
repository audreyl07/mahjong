import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Learn Mahjong</h1>
        <p className="text-gray-600 text-lg">
          A complete guide to mastering Mahjong — rules, scoring, and strategy.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Link to="/how-to-play">
          <div className="rounded-lg border p-6 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">How to Play</h2>
            <p className="text-gray-600">Learn the basics of Mahjong step-by-step.</p>
          </div>
        </Link>

        <Link to="/rules">
          <div className="rounded-lg border p-6 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">Rules</h2>
            <p className="text-gray-600">
              Explore different Mahjong rules and variations.
            </p>
          </div>
        </Link>

        <Link to="/calculator">
          <div className="rounded-lg border p-6 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">Points Calculator</h2>
            <p className="text-gray-600">Calculate your hand score instantly.</p>
          </div>
        </Link>
      </div>

      {/* Quick Start Section */}
      <div className="mt-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Get Started</h2>
        <p className="text-gray-600 mb-4">
          New to Mahjong? Start with the basics and build your knowledge step-by-step.
        </p>

        <Link to="/how-to-play">
          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
            Start Learning
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;