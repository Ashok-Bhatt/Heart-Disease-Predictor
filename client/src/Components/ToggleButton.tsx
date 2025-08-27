import React from 'react';
import { useTheme } from "../Context/ThemeContext";

interface ToggleButtonProps {
  labelOn?: string;
  labelOff?: string;
}

const ToggleButton: React.FC<ToggleButtonProps> = () => {
  const { theme, toggleTheme } = useTheme();
  const isChecked = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`w-14 h-8 flex items-center rounded-full border transition relative px-1 focus:outline-none ${isChecked ? 'bg-gray-700' : 'bg-gray-300'}`}
      aria-pressed={isChecked}
    >
      <span
        className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-white shadow transition-transform duration-300 ${isChecked ? 'translate-x-6' : 'translate-x-0'}`}
      />
    </button>
  );
};

export default ToggleButton;
