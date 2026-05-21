import React from "react";

function ThemeToggle() {
  const handleThemeChange = (e) => {
    document.documentElement.setAttribute("data-theme", e.target.value);
    localStorage.setItem("theme", e.target.value);
  };

  React.useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  return (
    <select
      className="select select-sm select-bordered ml-2"
      onChange={handleThemeChange}
      defaultValue={localStorage.getItem("theme") || "light"}
      aria-label="Theme toggle"
    >
      <option value="light">🌞 Light</option>
      <option value="dark">🌚 Dark</option>
      <option value="cupcake">🍰 Cupcake</option>
      <option value="bumblebee">🐝 Bumblebee</option>
      <option value="emerald">💚 Emerald</option>
      <option value="corporate">🏢 Corporate</option>
      <option value="synthwave">🌃 Synthwave</option>
      <option value="dracula">🧛 Dracula</option>
      <option value="night">🌙 Night</option>
      <option value="coffee">☕ Coffee</option>
      <option value="winter">❄️ Winter</option>
    </select>
  );
}

export default ThemeToggle;
