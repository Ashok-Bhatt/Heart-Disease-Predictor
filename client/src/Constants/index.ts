interface navItemsType {
    name : string;
    path: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

const navItems: navItemsType[] = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "FAQs", path: "/faqs" },
    { name: "Predictor", path: "/predict" },
];

const faqs: FAQItem[] = [
  {
    question: "How accurate is this predictor?",
    answer:
      "The predictor is based on a machine learning model trained on medical datasets. While it provides insights, it is not 100% accurate and should not replace professional medical advice.",
  },
  {
    question: "Is my data safe?",
    answer:
      "Yes, your data is only used for generating predictions. We do not store or share your personal health information.",
  },
  {
    question: "Can this replace a doctor's check-up?",
    answer:
      "No. This tool is for educational purposes only. Always consult a healthcare professional for proper diagnosis and treatment.",
  },
  {
    question: "Do I need to sign up to use the app?",
    answer:
      "No. You can use the prediction tool without creating an account. However, signing up allows you to save your history and track progress.",
  },
];

export {
    navItems,
    faqs,
}