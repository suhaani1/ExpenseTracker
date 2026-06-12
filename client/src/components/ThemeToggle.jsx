import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const {
    darkMode,
    setDarkMode,
  } = useTheme();

  return (
    <button
      onClick={() =>
        setDarkMode(!darkMode)
      }
      className="p-3 rounded-lg bg-gray-200 dark:bg-gray-700"
    >
      {darkMode ? (
        <FaSun />
      ) : (
        <FaMoon />
      )}
    </button>
  );
};

export default ThemeToggle;