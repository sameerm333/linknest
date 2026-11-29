import { useTheme } from "../context/useTheme";

export default function ThemeSwitcher() {
  const { theme, changeTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="btn btn-outline-secondary btn-sm"
      onClick={() => changeTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      title={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      <i className="bi bi-circle-half" aria-hidden="true"></i>
    </button>
  );
}