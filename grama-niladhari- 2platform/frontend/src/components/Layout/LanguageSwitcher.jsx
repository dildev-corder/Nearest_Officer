import React from "react";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      className="select select-sm select-bordered"
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      aria-label="Language selector"
    >
      <option value="en">🇬🇧 English</option>
      <option value="si">🇱🇰 සිංහල</option>
      <option value="ta">🇱🇰 தமிழ்</option>
    </select>
  );
}

export default LanguageSwitcher;
