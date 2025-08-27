import React from "react";

const About: React.FC = () => {
  return (
    <div className="flex-grow w-full mx-auto px-12 py-6 overflow-y-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        About Heart Disease Predictor
      </h1>

      {/* Intro Section */}
      <p className="text-lg text-gray-600 leading-relaxed text-center mb-12">
        Our Heart Disease Predictor is a web application built to help users
        assess the risk of heart disease using medical attributes such as{" "}
        <span className="font-semibold">age, cholesterol levels, blood pressure</span>, 
        and more.  
        While it does not replace professional medical advice, it can provide
        valuable insights for early awareness.
      </p>

      {/* Mission and Features */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 shadow-md rounded-2xl hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎯 Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            To empower individuals with tools that enable them to understand
            their health better and encourage preventive care through
            technology-driven solutions.
          </p>
        </div>

        <div className="bg-white p-6 shadow-md rounded-2xl hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            ⚙️ How It Works
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Users enter their medical data into the system.  
            Our trained machine learning model processes the inputs and predicts
            whether a person is at risk of heart disease, providing quick results
            and suggestions for further action.
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-12 bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-red-700 mb-2">
          ⚠️ Important Disclaimer
        </h3>
        <p className="text-gray-700 leading-relaxed">
          This tool is intended for <span className="font-semibold">educational and awareness purposes only</span>.  
          It is not a substitute for professional medical advice, diagnosis, or treatment.  
          Always seek the guidance of a qualified healthcare provider with any
          questions regarding your health.
        </p>
      </div>
    </div>
  );
};

export default About;