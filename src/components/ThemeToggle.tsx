import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const next = theme === 'light' ? 'dark' : 'light';
  return (
    <button type="button" onClick={toggleTheme} className="icon-btn" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === 'light' ? <HiMoon className="h-[18px] w-[18px]" /> : <HiSun className="h-[18px] w-[18px]" />}
    </button>
  );
};

export default ThemeToggle;
