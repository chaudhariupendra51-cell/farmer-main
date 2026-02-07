import { useLanguage } from '../context/LanguageContext';

const LanguageSelector = ({ value, onChange }) => {
  const { languages } = useLanguage();

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Preferred Language
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
