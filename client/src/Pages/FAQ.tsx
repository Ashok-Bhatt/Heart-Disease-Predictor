// src/pages/FAQ.tsx
import { FC, useState } from "react";
import {faqs} from "../Constants/index.ts";

const FAQ: FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex-grow bg-gray-50 dark:bg-gray-900 px-6 py-12 flex justify-center">
      <div className="max-w-3xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white text-center mb-8">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex justify-between items-center">
                {faq.question}
                <span className="ml-2 text-blue-600">
                  {openIndex === index ? "−" : "+"}
                </span>
              </h3>
              {openIndex === index && (
                <p className="mt-3 text-gray-600 dark:text-gray-300">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;