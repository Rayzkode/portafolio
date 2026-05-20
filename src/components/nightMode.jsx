import { Sun, Moon } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function NightMode() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // 🔁 función toggle
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="">
      <button
  onClick={toggleTheme}
  className="p-2 rounded-lg transition hover:bg-zinc-200 dark:hover:bg-zinc-700"
>
  {theme === "light" ? (
    <Moon className="text-gray-800 dark:text-yellow-400 transition" size={25} />
  ) : (
    <Sun className="text-yellow-400 transition" size={25} />
  )}
</button>
    </div>
  );
}