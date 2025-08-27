import React, {FC} from 'react'
import { Link } from "@tanstack/react-router";
import {FeatureCard} from "../Components/export.ts"

const Home: FC = () => {
  return (
    <div className="flex flex-col flex-grow items-center justify-center bg-gray-50 dark:bg-gray-900 px-6">
      {/* Hero Section */}
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
          Heart Disease Predictor
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Enter your health details and get an instant prediction of your heart
          disease risk. This tool is for educational purposes only.
        </p>

        {/* CTA */}
        <Link
          to="/predict"
          className="px-6 py-3 text-lg rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition"
        >
          Start Prediction
        </Link>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl w-full">
        <FeatureCard
          title="⚡ Instant Results"
          desc="Quickly analyze your data and get your risk prediction within seconds."
        />
        <FeatureCard
          title="🔒 Secure & Private"
          desc="Your health data is only used for prediction and is never shared."
        />
        <FeatureCard
          title="📊 Easy to Use"
          desc="Simple forms and clear results for everyone to understand."
        />
      </div>
    </div>
  );
};

export default Home;