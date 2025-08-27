import { FC } from "react";

interface FeatureProps {
  title: string;
  desc: string;
}

const FeatureCard: FC<FeatureProps> = ({ title, desc }) => (
  <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md text-center">
    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
      {title}
    </h3>
    <p className="text-gray-600 dark:text-gray-300">{desc}</p>
  </div>
);

export default FeatureCard;